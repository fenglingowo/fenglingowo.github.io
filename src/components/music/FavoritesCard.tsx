import type { MusicFavorites } from "../../data/playlist";

interface Props {
  favorites: MusicFavorites;
}

export default function FavoritesCard({ favorites }: Props) {
  return (
    <section className="favorites-card" aria-label="喜欢的曲风和音乐人">
      <div className="favorites-head">
        <p className="kicker">FAVORITES</p>
        <h3 className="favorites-title">喜欢的</h3>
      </div>

      <div className="favorites-group">
        <p className="favorites-label">曲风</p>
        <ul className="genre-list">
          {favorites.genres.map((genre) => (
            <li key={genre}>{genre}</li>
          ))}
        </ul>
      </div>

      <div className="favorites-group">
        <p className="favorites-label">常听的音乐人</p>
        <ul className="artist-list">
          {favorites.artists.map((artist, index) => (
            <li key={artist}>
              <span className="artist-no">{String(index + 1).padStart(2, "0")}</span>
              <span className="artist-name">{artist}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
