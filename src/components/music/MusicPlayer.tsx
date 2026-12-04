import { useEffect, useRef, useState, type CSSProperties } from "react";
import { tracks } from "../../data/playlist";
import "./player.css";

interface LyricLine {
  time: number;
  text: string;
}

/** 解析 LRC：[mm:ss.xx] 歌词 */
function parseLrc(raw: string): LyricLine[] {
  const lines: LyricLine[] = [];
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\](.*)$/);
    if (!match) continue;
    const minutes = Number(match[1]);
    const seconds = Number(match[2]);
    const ms = Number((match[3] ?? "0").padEnd(3, "0"));
    const text = match[4].trim();
    lines.push({ time: minutes * 60 + seconds + ms / 1000, text });
  }
  return lines.sort((a, b) => a.time - b.time);
}

function formatTime(value: number): string {
  if (!Number.isFinite(value) || value < 0) return "00:00";
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lyricsRef = useRef<HTMLDivElement | null>(null);

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [lyrics, setLyrics] = useState<LyricLine[]>([]);
  const [activeLine, setActiveLine] = useState(-1);
  const [failed, setFailed] = useState(false);

  const track = tracks[index];
  const playable = Boolean(track.src);

  // 挂载时连接布局里的全局音频元素，实现跨页面持续播放
  useEffect(() => {
    const audio = document.querySelector<HTMLAudioElement>("[data-global-audio]");
    if (!audio) return;
    audioRef.current = audio;

    // 从全局音频恢复状态：切页回来时曲目、进度、音量都还在
    const matched = audio.src
      ? tracks.findIndex(
          (item) =>
            item.src &&
            new URL(item.src, window.location.href).pathname ===
              new URL(audio.src).pathname,
        )
      : -1;
    if (matched >= 0) setIndex(matched);
    setPlaying(!audio.paused);
    setCurrent(audio.currentTime || 0);
    setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    setVolume(audio.volume);

    const onTime = () => setCurrent(audio.currentTime);
    const onMeta = () => setDuration(audio.duration || 0);
    const onEnded = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      // 只解除监听，不暂停：离开页面后音乐要继续播放
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audioRef.current = null;
    };
    // 只在挂载时执行一次
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** 切换曲目：直接操作全局音频，并把界面状态同步回来 */
  const loadTrack = async (nextIndex: number, autoplay: boolean) => {
    const audio = audioRef.current;
    const next = tracks[nextIndex];
    if (!audio) return;

    setIndex(nextIndex);
    setCurrent(0);
    setDuration(0);
    setFailed(false);

    if (!next.src) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      setPlaying(false);
      setLyrics([]);
      setActiveLine(-1);
      return;
    }

    const target = new URL(next.src, window.location.href).href;
    // 同一首歌不重复换源，避免切页回来时从头播放
    if (audio.src !== target) {
      audio.src = next.src;
      audio.load();
    }

    if (!autoplay) return;

    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setFailed(true);
    }
  };

  // 加载歌词
  useEffect(() => {
    let cancelled = false;
    setLyrics([]);
    setActiveLine(-1);

    if (!track.lyrics) return;

    fetch(track.lyrics)
      .then((res) => (res.ok ? res.text() : ""))
      .then((text) => {
        if (!cancelled && text) setLyrics(parseLrc(text));
      })
      .catch(() => {
        // 歌词加载失败时静默处理
      });

    return () => {
      cancelled = true;
    };
  }, [track.lyrics]);

  // 根据播放进度找当前歌词
  useEffect(() => {
    if (!lyrics.length) return;
    let active = -1;
    for (let i = 0; i < lyrics.length; i += 1) {
      if (current >= lyrics[i].time) active = i;
      else break;
    }
    setActiveLine(active);
  }, [current, lyrics]);

  // 歌词跟随滚动
  useEffect(() => {
    const box = lyricsRef.current;
    if (!box || activeLine < 0) return;
    const line = box.querySelector<HTMLElement>(`[data-line="${activeLine}"]`);
    if (!line) return;
    const target = line.offsetTop - box.clientHeight / 2 + line.clientHeight / 2;
    box.scrollTo({ top: target, behavior: "smooth" });
  }, [activeLine]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !playable) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    // 还没载入过音源时，先把当前曲目装进全局音频
    if (!audio.src) {
      await loadTrack(index, true);
      return;
    }

    try {
      await audio.play();
      setPlaying(true);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  };

  const playAt = (nextIndex: number) => {
    void loadTrack(nextIndex, true);
  };

  const step = (delta: number) => {
    const nextIndex = (index + delta + tracks.length) % tracks.length;
    playAt(nextIndex);
  };

  const onSeek = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setCurrent(value);
  };

  const onVolume = (value: number) => {
    const audio = audioRef.current;
    setVolume(value);
    if (audio) audio.volume = value;
  };

  const progress = duration ? (current / duration) * 100 : 0;

  return (
    <div className="player">
      <div className="player-art">
        <div className={`player-cover${playing ? " is-playing" : ""}`}>
          <img src={track.cover} alt={`${track.title} 封面`} />
        </div>
        <div className="player-art-glow" aria-hidden="true" />
      </div>

      <div className="player-main">
        <div className="player-meta">
          <p className="player-label">NOW PLAYING</p>
          <h3 className="player-title">{track.title}</h3>
          <p className="player-artist">{track.artist}</p>
        </div>

        <div className="player-lyrics" ref={lyricsRef}>
          {lyrics.length ? (
            lyrics.map((line, i) => (
              <p
                key={`${line.time}-${i}`}
                data-line={i}
                className={`lyric-line${i === activeLine ? " is-active" : ""}`}
              >
                {line.text || "..."}
              </p>
            ))
          ) : (
            <p className="lyric-empty">
              {playable ? "这首歌还没有歌词" : "这首是占位曲目，音源待添加"}
            </p>
          )}
        </div>

        <div className="player-progress">
          <span>{formatTime(current)}</span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={current}
            onChange={(event) => onSeek(Number(event.target.value))}
            style={{ "--progress": `${progress}%` } as CSSProperties}
            aria-label="播放进度"
          />
          <span>{formatTime(duration)}</span>
        </div>

        <div className="player-controls">
          <button type="button" className="ctrl" onClick={() => step(-1)} aria-label="上一首">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M18 6 9 12l9 6V6ZM6 6v12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            type="button"
            className="ctrl ctrl--play"
            onClick={togglePlay}
            disabled={!playable}
            aria-label={playing ? "暂停" : "播放"}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M8 5h3v14H8zM13 5h3v14h-3z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" />
              </svg>
            )}
          </button>

          <button type="button" className="ctrl" onClick={() => step(1)} aria-label="下一首">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l9 6-9 6V6ZM18 6v12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="player-volume">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M4 10v4h3l4 3V7l-4 3H4Z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(event) => onVolume(Number(event.target.value))}
              aria-label="音量"
            />
          </div>
        </div>

        {failed && <p className="player-error">音频加载失败了，检查一下文件路径。</p>}
      </div>

      <ol className="player-list">
        {tracks.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              className={`track${i === index ? " is-current" : ""}${item.src ? "" : " is-empty"}`}
              onClick={() => void playAt(i)}
            >
              <span className="track-no">{String(i + 1).padStart(2, "0")}</span>
              <span className="track-name">{item.title}</span>
              <span className="track-artist">{item.artist}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
