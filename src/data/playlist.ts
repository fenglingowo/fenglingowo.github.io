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
 * 曲目库：目前 10 首都有音源。
 * 加歌时把音频放进 public/music/，再补上 src 即可。
 */
export const tracks: Track[] = [
  {
    id: "yorushika-music",
    title: "所以我放弃了音乐",
    artist: "ヨルシカ",
    src: "/music/所以我放弃了音乐.mp3",
    cover: "/member_full-1.png",
  },
  {
    id: "mygo-shi-chaoban",
    title: "诗超绊",
    artist: "mygo",
    src: "/music/诗超绊.mp3",
    cover: "/member_full-2.png",
  },
  {
    id: "zutomayo-usojanai",
    title: "嘘じゃない",
    artist: "真夜中",
    src: "/music/嘘じゃない.mp3",
    cover: "/member_full-3.png",
  },
  {
    id: "mygo-moudoku",
    title: "猛独",
    artist: "mygo",
    src: "/music/猛独侵袭.mp3",
    cover: "/member_full-4.png",
  },
  {
    id: "millsage-odd-dice",
    title: "odd dice",
    artist: "millsage",
    src: "/music/Odd Dice.m4a",
    cover: "/snap_full.png",
  },
  {
    id: "pushin-majo",
    title: "魔女与折纸",
    artist: "普信主义",
    src: "/music/魔女与折纸.mp3",
    cover: "/snap_full-1.png",
  },
  {
    id: "seishin-rock",
    title: "摇滚永不停歇",
    artist: "神圣放逐乐队",
    src: "/music/摇滚永不停歇.mp3",
    cover: "/snap_full2.png",
  },
  {
    id: "xiaoxuesheng",
    title: "小学生",
    artist: "指错",
    src: "/music/xiaoxuesheng.mp3",
    cover: "/member_full4.png",
  },
  {
    id: "topkingcream-kingyo",
    title: "金鱼",
    artist: "TopKingCream",
    src: "/music/金鱼坏天气.mp3",
    cover: "/member_full.png",
  },
  {
    id: "ian-yi-joshikousei",
    title: "女子高中生神隐事件",
    artist: "伊恩一",
    src: "/music/女子高中生神隐事件.mp3",
    cover: "/member_full-2.png",
  },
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
 * 歌单：jpop/anisong 和摇滚两类。
 * 独摇、术摇的曲目都放在第二张「各种各样的摇滚乐」里。
 */
export const playlists: Playlist[] = [
  {
    id: "loop",
    name: "jpop/anisong",
    description: "一些大众的喜欢的。",
    cover: "/member_full4.png",
    tracks: pick("yorushika-music", "mygo-shi-chaoban", "zutomayo-usojanai", "mygo-moudoku"),
  },
  {
    id: "rock",
    name: "各种各样的摇滚乐（流行朋克，中日术摇，数摇，emo++）",
    description: "我独爱的小众的",
    cover: "/snap_full2.png",
    tracks: pick(
      "millsage-odd-dice",
      "pushin-majo",
      "seishin-rock",
      "xiaoxuesheng",
      "topkingcream-kingyo",
      "ian-yi-joshikousei",
    ),
  },
];

/** 默认音量（0-1）：首次访问时使用；用户拖动后以浏览器记住的音量为准 */
export const defaultVolume = 0.12;

/** 喜欢的曲风和音乐人：继续按自己的口味补充 */
export const favorites: MusicFavorites = {
  genres: ["jpop", "独立摇滚", "流行摇滚", "anisong", "VOCALOID"],
  artists: ["夜鹿", "TOPKINGCREAM", "輕鸞軸心", "指错"],
};
