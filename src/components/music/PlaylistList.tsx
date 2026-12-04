import type { Playlist } from "../../data/playlist";

interface Props {
  playlists: Playlist[];
  openId: string | null;
  currentPlaylistId: string;
  currentTrackId?: string;
  playing: boolean;
  onToggle: (id: string) => void;
  onSelect: (playlist: Playlist, index: number) => void;
}

export default function PlaylistList({
  playlists,
  openId,
  currentPlaylistId,
  currentTrackId,
  playing,
  onToggle,
  onSelect,
}: Props) {
  return (
    <div className="playlist-grid">
      {playlists.map((playlist) => {
        const isOpen = openId === playlist.id;

        return (
          <article key={playlist.id} className={`playlist-card${isOpen ? " is-open" : ""}`}>
            <button
              type="button"
              className="playlist-cover"
              onClick={() => onToggle(playlist.id)}
              aria-expanded={isOpen}
              aria-controls={`playlist-tracks-${playlist.id}`}
              aria-label={`${isOpen ? "收起" : "展开"}歌单：${playlist.name}`}
            >
              <img src={playlist.cover} alt={`${playlist.name} 封面`} loading="lazy" decoding="async" />
              <span className="playlist-cover-shade" aria-hidden="true" />
              <span className="playlist-count">{playlist.tracks.length} 首</span>
              <span className="playlist-cover-hint">{isOpen ? "收起曲目" : "展开曲目"}</span>
            </button>

            <div className="playlist-copy">
              <h3 className="playlist-name">{playlist.name}</h3>
              <p className="playlist-desc">{playlist.description}</p>
            </div>

            <div
              className="playlist-expand"
              id={`playlist-tracks-${playlist.id}`}
              aria-hidden={!isOpen}
              inert={isOpen ? undefined : true}
            >
              <div className="playlist-expand-inner">
                <ol className="playlist-tracks">
                  {playlist.tracks.map((track, index) => {
                    const isCurrent =
                      playlist.id === currentPlaylistId && track.id === currentTrackId;
                    const playable = Boolean(track.src);

                    return (
                      <li key={`${playlist.id}-${track.id}-${index}`}>
                        <button
                          type="button"
                          className={`pl-track${isCurrent ? " is-current" : ""}${playable ? "" : " is-empty"}`}
                          onClick={() => onSelect(playlist, index)}
                          disabled={!playable}
                        >
                          <span className="pl-track-no">{String(index + 1).padStart(2, "0")}</span>
                          <span className="pl-track-text">
                            <span className="pl-track-title">{track.title}</span>
                            <span className="pl-track-artist">{track.artist}</span>
                          </span>

                          {playable ? (
                            isCurrent && playing ? (
                              <span className="pl-playing" aria-label="正在播放">
                                <i />
                                <i />
                                <i />
                              </span>
                            ) : (
                              <span className="pl-track-go" aria-hidden="true">
                                <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
                                  <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                                </svg>
                              </span>
                            )
                          ) : (
                            <span className="pl-track-badge">音源待补</span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
