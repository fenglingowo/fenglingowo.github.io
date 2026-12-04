import type { CSSProperties } from "react";
import type { Track } from "../../data/playlist";

interface Props {
  track: Track;
  cover: string;
  playlistName: string;
  playing: boolean;
  current: number;
  duration: number;
  failed: boolean;
  volume: number;
  muted: boolean;
  onToggle: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (value: number) => void;
  onVolume: (value: number) => void;
  onMute: () => void;
}

function formatTime(value: number): string {
  if (!Number.isFinite(value) || value < 0) return "00:00";
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function CompactPlayer({
  track,
  cover,
  playlistName,
  playing,
  current,
  duration,
  failed,
  volume,
  muted,
  onToggle,
  onPrev,
  onNext,
  onSeek,
  onVolume,
  onMute,
}: Props) {
  const playable = Boolean(track.src);
  const progress = duration ? Math.min((current / duration) * 100, 100) : 0;
  const silent = muted || volume === 0;

  return (
    <section className="compact-player" aria-label="音乐播放器">
      <div className={`cp-cover${playing ? " is-playing" : ""}`}>
        <img src={cover} alt={`${track.title} 封面`} />
        <span className="cp-cover-glow" aria-hidden="true" />
      </div>

      <div className="cp-main">
        <p className="cp-label">
          NOW PLAYING
          <span className="cp-playlist">· {playlistName}</span>
        </p>
        <h3 className="cp-title" title={track.title}>
          {track.title}
        </h3>
        <p className="cp-artist">{track.artist}</p>

        <div className="cp-progress">
          <span>{formatTime(current)}</span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(current, duration || 0)}
            onChange={(event) => onSeek(Number(event.target.value))}
            style={{ "--progress": `${progress}%` } as CSSProperties}
            aria-label="播放进度"
          />
          <span>{formatTime(duration)}</span>
        </div>

        <div className="cp-controls">
          <button type="button" className="cp-btn" onClick={onPrev} aria-label="上一首">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M18 6 9 12l9 6V6ZM6 6v12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            type="button"
            className="cp-btn cp-btn--play"
            onClick={onToggle}
            disabled={!playable}
            aria-label={playing ? "暂停" : "播放"}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
                <path d="M8 5h3v14H8zM13 5h3v14h-3z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" />
              </svg>
            )}
          </button>

          <button type="button" className="cp-btn" onClick={onNext} aria-label="下一首">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l9 6-9 6V6ZM18 6v12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="cp-volume">
            <button
              type="button"
              className="cp-mute"
              onClick={onMute}
              aria-label={silent ? "取消静音" : "静音"}
              title={silent ? "取消静音" : "静音"}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M4 10v4h3l4 3V7l-4 3H4Z" strokeLinecap="round" strokeLinejoin="round" />
                {silent ? (
                  <path d="m16 9 5 6M21 9l-5 6" strokeLinecap="round" />
                ) : (
                  <>
                    <path d="M16.5 8.5a5 5 0 0 1 0 7" strokeLinecap="round" />
                    <path d="M19 6a8 8 0 0 1 0 12" strokeLinecap="round" />
                  </>
                )}
              </svg>
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(event) => onVolume(Number(event.target.value))}
              style={{ "--volume": `${volume * 100}%` } as CSSProperties}
              aria-label="音量"
            />
          </div>
        </div>

        {failed && <p className="cp-error">音频加载失败了，检查一下文件路径。</p>}
      </div>
    </section>
  );
}
