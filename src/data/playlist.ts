export interface Track {
  id: string;
  title: string;
  artist: string;
  /** 音频地址，留空表示占位曲目 */
  src: string | null;
  cover: string;
  /** LRC 歌词地址 */
  lyrics: string | null;
}

/**
 * 歌单：目前只有第一首有音频，其余是占位。
 * 加歌时把音频放进 public/music/，再补上 src 和歌词路径即可。
 */
export const tracks: Track[] = [
  {
    id: "xiaoxuesheng",
    title: "小学生的原创",
    artist: "佚名",
    src: "/music/xiaoxuesheng.mp3",
    cover: "/member_full4.png",
    lyrics: "/music/lyrics/xiaoxuesheng.lrc",
  },
  { id: "track-02", title: "待添加曲目 02", artist: "待补充", src: null, cover: "/member_full-1.png", lyrics: null },
  { id: "track-03", title: "待添加曲目 03", artist: "待补充", src: null, cover: "/member_full-2.png", lyrics: null },
  { id: "track-04", title: "待添加曲目 04", artist: "待补充", src: null, cover: "/member_full-3.png", lyrics: null },
  { id: "track-05", title: "待添加曲目 05", artist: "待补充", src: null, cover: "/member_full-4.png", lyrics: null },
  { id: "track-06", title: "待添加曲目 06", artist: "待补充", src: null, cover: "/member_full.png", lyrics: null },
  { id: "track-07", title: "待添加曲目 07", artist: "待补充", src: null, cover: "/snap_full.png", lyrics: null },
  { id: "track-08", title: "待添加曲目 08", artist: "待补充", src: null, cover: "/snap_full-1.png", lyrics: null },
  { id: "track-09", title: "待添加曲目 09", artist: "待补充", src: null, cover: "/snap_full2.png", lyrics: null },
  { id: "track-10", title: "待添加曲目 10", artist: "待补充", src: null, cover: "/member_full4.png", lyrics: null },
];
