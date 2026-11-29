// 爱好占位数据：视觉阶段先撑起卡片，后续替换为真实内容
export type Hobby = {
  title: string;
  desc: string;
  icon: "camera" | "music" | "book";
  cover: string;
};

export const placeholderHobbies: Hobby[] = [
  {
    title: "摄影",
    desc: "拍天空、街角和偶尔路过的小猫，喜欢光线落下来的瞬间。",
    icon: "camera",
    cover: "linear-gradient(135deg, #ffe0cf 0%, #f3b39a 60%, #d08a6c 100%)",
  },
  {
    title: "音乐",
    desc: "通勤路上循环的歌单，安静的时候会戴上耳机把一张专辑听完。",
    icon: "music",
    cover: "linear-gradient(135deg, #d9e0ff 0%, #a9b5ee 60%, #7f8ccd 100%)",
  },
  {
    title: "阅读",
    desc: "读小说也读杂书，书页折角的地方，通常就是当时被打动的地方。",
    icon: "book",
    cover: "linear-gradient(135deg, #ffe2ee 0%, #f2aec8 60%, #c98aa8 100%)",
  },
];
