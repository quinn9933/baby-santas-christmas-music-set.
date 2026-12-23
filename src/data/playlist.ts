
export interface Track {
  id: string;
  trackNumber: number;
  title: string;
  artist: string;
  youtubeUrl: string;
  vinylColor: string;
  labelColor: string;
  personalMessage: string;
  art:
    | 'tree'
    | 'santa'
    | 'snowman'
    | 'bells'
    | 'wreath'
    | 'sleigh'
    | 'candycane'
    | 'star'
    | 'gift';
}

export const PLAYLIST: Track[] = [
  {
    id: 'disc_01',
    trackNumber: 1,
    title: "để dành cho em",
    artist: "Dangrangto",
    youtubeUrl: "https://www.youtube.com/watch?v=QxXYWMIQAcQ",
    vinylColor: '#D9433D',
    labelColor: '#F7F2E8',
    personalMessage: 'thấy bài này dễ thương',
    art: 'tree',
  },
  {
    id: 'disc_02',
    trackNumber: 2,
    title: "chẳng giống giáng sinh",
    artist: "Lu, Willistic & datfitzx",
    youtubeUrl: "https://www.youtube.com/watch?v=7Bh8FOTNWAE",
    vinylColor: '#20543C',
    labelColor: '#F7F2E8',
    personalMessage: 'với tiết trời 30 mấy độ thì chẳng giống',
    art: 'snowman',
  },
  {
    id: 'disc_03',
    trackNumber: 3,
    title: "All I Want for Christmas Is You x FE!N",
    artist: "Travis Scott x Mariah Carey (feat. Playboi Carti)",
    youtubeUrl: "https://www.youtube.com/watch?v=-akWvhjfTb0",
    vinylColor: '#233B59',
    labelColor: '#F2C75C',
    personalMessage: 'Giáng Sinh EDM khom 😏',
    art: 'bells',
  },
  {
    id: 'disc_04',
    trackNumber: 4,
    title: "merry shrimpmas!",
    artist: "",
    youtubeUrl: "https://www.youtube.com/watch?v=Es6tTdS7LqQ",
    vinylColor: '#F2C75C',
    labelColor: '#D9433D',
    personalMessage: 'chúc baby merry shrimpmas!',
    art: 'santa',
  },
  {
    id: 'disc_05',
    trackNumber: 5,
    title: "Dáng Xinh",
    artist: "Low G",
    youtubeUrl: "https://www.youtube.com/watch?v=oFC_h_RKNhE",
    vinylColor: '#C9DCCB',
    labelColor: '#20543C',
    personalMessage: 'hưởng chút không khí Giáng Sinh Đà Lạt',
    art: 'wreath',
  },
  {
    id: 'disc_06',
    trackNumber: 6,
    title: "Em Trang Trí",
    artist: "Ngọt",
    youtubeUrl: "https://www.youtube.com/watch?v=KypuJGsZ8pQ",
    vinylColor: '#252525',
    labelColor: '#F7F2E8',
    personalMessage: 'em trang trí quà tặng baby',
    art: 'sleigh',
  },
  {
    id: 'disc_07',
    trackNumber: 7,
    title: "Santa Baby",
    artist: "Laufey",
    youtubeUrl: "https://www.youtube.com/watch?v=6_SsGMeJIHk",
    vinylColor: '#F08A85',
    labelColor: '#F7F2E8',
    personalMessage: 'cậu đấy cậu đấy',
    art: 'candycane',
  },
  {
    id: 'disc_08',
    trackNumber: 8,
    title: "Santa Tell Me",
    artist: "Ariana Grande",
    youtubeUrl: "https://www.youtube.com/watch?v=jnXxxKZ57Tw",
    vinylColor: '#EFE7D6',
    labelColor: '#D9433D',
    personalMessage: 'Santa tell me năm nay GIáng Sinh người đang nghe bài này là một baby ngoan',
    art: 'star',
  },
  {
    id: 'disc_09',
    trackNumber: 9,
    title: "It's the Most Wonderful Time of the Year",
    artist: "Andy Williams",
    youtubeUrl: "https://www.youtube.com/watch?v=cbZTfrhcamA",
    vinylColor: '#3D7A5C',
    labelColor: '#F2C75C',
    personalMessage: 'nhỉiii',
    art: 'gift',
  },
];
