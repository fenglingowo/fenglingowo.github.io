export interface Track {
  id: string;
  title: string;
  artist: string;
  /** 音频地址，留空表示占位曲目 */
  src: string | null;
  cover: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  /** 歌单封面 */
  cover: string;
  tracks: Track[];
}

export interface MusicFavorites {
  genres: string[];
  artists: string[];
}

/**
 * 曲目库：目前只有第一首有音频，其余是占位。
 * 加歌时把音频放进 public/music/，再补上 src 即可。
 */
export const tracks: Track[] = [
  {
    id: "xiaoxuesheng",
    title: "小学生的原创",
    artist: "佚名",
    src: "/music/xiaoxuesheng.mp3",
    cover: "/member_full4.png",
  },
  { id: "track-02", title: "待添加曲目 02", artist: "待补充", src: null, cover: "/member_full-1.png" },
  { id: "track-03", title: "待添加曲目 03", artist: "待补充", src: null, cover: "/member_full-2.png" },
  { id: "track-04", title: "待添加曲目 04", artist: "待补充", src: null, cover: "/member_full-3.png" },
  { id: "track-05", title: "待添加曲目 05", artist: "待补充", src: null, cover: "/member_full-4.png" },
  { id: "track-06", title: "待添加曲目 06", artist: "待补充", src: null, cover: "/member_full.png" },
  { id: "track-07", title: "待添加曲目 07", artist: "待补充", src: null, cover: "/snap_full.png" },
  { id: "track-08", title: "待添加曲目 08", artist: "待补充", src: null, cover: "/snap_full-1.png" },
  { id: "track-09", title: "待添加曲目 09", artist: "待补充", src: null, cover: "/snap_full2.png" },
  { id: "track-10", title: "待添加曲目 10", artist: "待补充", src: null, cover: "/member_full4.png" },
];

const trackById = new Map(tracks.map((track) => [track.id, track]));

/** 按 id 取曲目，写错 id 时在构建阶段直接报错 */
function pick(...ids: string[]): Track[] {
  return ids.map((id) => {
    const track = trackById.get(id);
    if (!track) throw new Error(`歌单引用了不存在的曲目：${id}`);
    return track;
  });
}

/**
 * 歌单：三个占位歌单，封面复用现有图片。
 * 只有《小学生的原创》有音源，所以每个歌单都放了它，保证每个歌单至少能播一首。
 */
export const playlists: Playlist[] = [
  {
    id: "loop",
    name: "循环播放",
    description: "最近反复听的那几首，写东西的时候一直放着。",
    cover: "/member_full4.png",
    tracks: pick("xiaoxuesheng", "track-02", "track-03"),
  },
  {
    id: "midnight",
    name: "深夜耳机",
    description: "适合一个人待着的时候，音量不用开太大。",
    cover: "/snap_full2.png",
    tracks: pick("xiaoxuesheng", "track-04", "track-05", "track-06"),
  },
  {
    id: "on-the-road",
    name: "在路上",
    description: "走路、坐车、等红灯的时候随手点开。",
    cover: "/snap_full-1.png",
    tracks: pick("xiaoxuesheng", "track-07", "track-08", "track-09", "track-10"),
  },
];

/** 默认音量（0-1）：首次访问时使用；用户拖动后以浏览器记住的音量为准 */
export const defaultVolume = 0.7;

/** 喜欢的曲风和音乐人：占位内容，之后直接改这里 */
export const favorites: MusicFavorites = {
  genres: ["城市流行", "日系摇滚", "电子", "Lo-fi", "民谣"],
  artists: ["米津玄师", "宇多田光", "落日飞车", "陈绮贞", "YOASOBI"],
};
