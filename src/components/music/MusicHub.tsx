import { useEffect, useRef, useState } from "react";
import { defaultVolume, favorites, playlists, tracks, type Playlist } from "../../data/playlist";
import CompactPlayer from "./CompactPlayer";
import FavoritesCard from "./FavoritesCard";
import PlaylistList from "./PlaylistList";
import "./music.css";

const PLAYLIST_STORAGE_KEY = "music-playlist-id";
const VOLUME_STORAGE_KEY = "music-volume";
const DEFAULT_PLAYLIST = playlists[0];

/** 记住用户拖动后的音量；隐私模式下失败也不影响播放 */
function rememberVolume(value: number): void {
  try {
    localStorage.setItem(VOLUME_STORAGE_KEY, String(value));
  } catch {
    // 存不了就只在本次页面会话里生效
  }
}

export default function MusicHub() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastVolumeRef = useRef(defaultVolume);

  const [queue, setQueue] = useState(DEFAULT_PLAYLIST.tracks);
  const [queueId, setQueueId] = useState(DEFAULT_PLAYLIST.id);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);
  const [volume, setVolume] = useState(defaultVolume);
  const [muted, setMuted] = useState(false);
  const [openId, setOpenId] = useState<string | null>(DEFAULT_PLAYLIST.id);

  const track = queue[index] ?? queue[0] ?? tracks[0];
  const currentPlaylist = playlists.find((item) => item.id === queueId) ?? DEFAULT_PLAYLIST;
  const playlistName = currentPlaylist.name;

  // 挂载时连接布局里的全局音频，切页回来恢复曲目与进度
  useEffect(() => {
    const audio = document.querySelector<HTMLAudioElement>("[data-global-audio]");
    if (!audio) return;
    audioRef.current = audio;

    // 音量：优先用上次拖动的值，没有就用 defaultVolume
    let storedVolume = defaultVolume;
    try {
      const raw = localStorage.getItem(VOLUME_STORAGE_KEY);
      const parsed = raw === null ? Number.NaN : Number(raw);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) storedVolume = parsed;
    } catch {
      // 隐私模式读不到 localStorage 时用默认音量
    }
    audio.volume = storedVolume;
    lastVolumeRef.current = storedVolume > 0 ? storedVolume : defaultVolume;
    setVolume(storedVolume);
    setMuted(audio.muted);

    const matched = audio.src
      ? tracks.find(
          (item) =>
            item.src &&
            new URL(item.src, window.location.href).pathname ===
              new URL(audio.src).pathname,
        )
      : undefined;

    if (matched) {
      let savedId: string | null = null;
      try {
        savedId = sessionStorage.getItem(PLAYLIST_STORAGE_KEY);
      } catch {
        // 隐私模式下拿不到 sessionStorage 时按默认歌单处理
      }

      const list =
        playlists.find(
          (item) => item.id === savedId && item.tracks.some((entry) => entry.id === matched.id),
        ) ??
        playlists.find((item) => item.tracks.some((entry) => entry.id === matched.id)) ??
        DEFAULT_PLAYLIST;
      const listIndex = list.tracks.findIndex((entry) => entry.id === matched.id);

      if (listIndex >= 0) {
        setQueue(list.tracks);
        setQueueId(list.id);
        setIndex(listIndex);
        setOpenId(list.id);
      }
    }

    setPlaying(!audio.paused && !audio.ended);
    setCurrent(audio.currentTime || 0);
    setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);

    const onTime = () => setCurrent(audio.currentTime);
    const onMeta = () => setDuration(audio.duration || 0);
    const onEnded = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onError = () => setFailed(true);

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);

    return () => {
      // 只解绑监听，不暂停：离开页面后音乐继续播放
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, []);

  /** 选中某个歌单里的曲目，并把播放队列切换到该歌单 */
  const loadTrack = async (list: Playlist, nextIndex: number, autoplay: boolean) => {
    const audio = audioRef.current;
    const next = list.tracks[nextIndex];
    if (!audio || !next?.src) return;

    setQueue(list.tracks);
    setQueueId(list.id);
    setIndex(nextIndex);
    setFailed(false);

    try {
      sessionStorage.setItem(PLAYLIST_STORAGE_KEY, list.id);
    } catch {
      // 存不了就只在本次页面会话里生效
    }

    const target = new URL(next.src, window.location.href).href;
    // 同一首歌不重复换源，避免切页回来时从头播放
    if (audio.src !== target) {
      audio.src = next.src;
      audio.load();
      setCurrent(0);
      setDuration(0);
    }

    if (!autoplay) return;

    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setFailed(true);
    }
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !track?.src) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    // 还没载入过音源时，先把当前曲目装进全局音频
    if (!audio.src) {
      const list = playlists.find((item) => item.id === queueId) ?? DEFAULT_PLAYLIST;
      await loadTrack(list, index, true);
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

  /** 在当前歌单内找下一首有音源的歌，跳过占位曲目 */
  const step = (delta: number) => {
    if (!queue.length) return;

    let nextIndex = -1;
    for (let offset = 1; offset <= queue.length; offset += 1) {
      const candidate = (index + delta * offset + queue.length) % queue.length;
      if (queue[candidate]?.src) {
        nextIndex = candidate;
        break;
      }
    }

    if (nextIndex < 0 || nextIndex === index) return;
    const list = playlists.find((item) => item.id === queueId) ?? DEFAULT_PLAYLIST;
    void loadTrack(list, nextIndex, true);
  };

  const playFromPlaylist = (list: Playlist, trackIndex: number) => {
    if (!list.tracks[trackIndex]?.src) return;

    if (list.id === queueId && trackIndex === index) {
      void togglePlay();
      return;
    }

    void loadTrack(list, trackIndex, true);
  };

  const seek = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setCurrent(value);
  };

  const changeVolume = (value: number) => {
    const next = Math.min(1, Math.max(0, value));
    const audio = audioRef.current;

    setVolume(next);
    setMuted(false);
    if (next > 0) lastVolumeRef.current = next;

    if (audio) {
      audio.volume = next;
      audio.muted = false;
    }
    rememberVolume(next);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.muted || volume === 0) {
      const restored = lastVolumeRef.current > 0 ? lastVolumeRef.current : defaultVolume;
      audio.muted = false;
      audio.volume = restored;
      setMuted(false);
      setVolume(restored);
      rememberVolume(restored);
      return;
    }

    lastVolumeRef.current = audio.volume;
    audio.muted = true;
    setMuted(true);
  };

  const togglePlaylist = (id: string) => {
    setOpenId((previous) => (previous === id ? null : id));
  };

  return (
    <div className="music-dashboard">
      <div className="music-top">
        <CompactPlayer
          track={track}
          cover={currentPlaylist.cover}
          playlistName={playlistName}
          playing={playing}
          current={current}
          duration={duration}
          failed={failed}
          volume={volume}
          muted={muted}
          onToggle={() => void togglePlay()}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
          onSeek={seek}
          onVolume={changeVolume}
          onMute={toggleMute}
        />
        <FavoritesCard favorites={favorites} />
      </div>

      <PlaylistList
        playlists={playlists}
        openId={openId}
        currentPlaylistId={queueId}
        currentTrackId={track?.id}
        playing={playing}
        onToggle={togglePlaylist}
        onSelect={playFromPlaylist}
      />
    </div>
  );
}
