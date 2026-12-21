export interface Track {
  id: string;
  trackNumber: number;
  title: string;
  artist: string;
  spotifyUri: string;
  spotifyUrl: string;
  vinylColor: string;
  labelColor: string;
  personalMessage: string;
  art: 'tree' | 'santa' | 'snowman' | 'bells' | 'wreath' | 'sleigh' | 'candycane' | 'star' | 'gift';
}

// Exactly 9 tracks, in order. Every spotifyUri must be a real ID taken from an
// official open.spotify.com/track/<id> link — never guessed.
// NOTE: Track 08 is intentionally empty — the link supplied for it was a
// duplicate of Track 07 (6CMROH0r43Pot5yE955p2T). Paste the real
// "Đắp Chăn Bông" track URL here to enable playback for that vinyl.
export const PLAYLIST: Track[] = [
  {
    id: 'disc_01',
    trackNumber: 1,
    title: 'để dành cho em',
    artist: 'Dangrangto, DONAL',
    spotifyUri: 'spotify:track:2HEd2fkMbbIclpv8pYvWW0',
    spotifyUrl: 'https://open.spotify.com/track/2HEd2fkMbbIclpv8pYvWW0',
    vinylColor: '#D9433D',
    labelColor: '#F7F2E8',
    personalMessage: 'thấy bài này zễ thương',
    art: 'tree',
  },
  {
    id: 'disc_02',
    trackNumber: 2,
    title: 'Dáng Xinh',
    artist: 'Low G, Trungng',
    spotifyUri: 'spotify:track:6NAlg9IZh3T3uQVeBtmjo3',
    spotifyUrl: 'https://open.spotify.com/track/6NAlg9IZh3T3uQVeBtmjo3',
    vinylColor: '#20543C',
    labelColor: '#F7F2E8',
    personalMessage: 'năm nào cũng nghe để hưởng tí không khí lạnh Hà Nội 🥹',
    art: 'snowman',
  },
  {
    id: 'disc_03',
    trackNumber: 3,
    title: 'Em Trang Trí',
    artist: 'Ngọt',
    spotifyUri: 'spotify:track:0lizgQ7Qw35od7CYaoMBZb',
    spotifyUrl: 'https://open.spotify.com/track/0lizgQ7Qw35od7CYaoMBZb',
    vinylColor: '#233B59',
    labelColor: '#F2C75C',
    personalMessage: 'dịu dàng nhẹ nhàng xinh xắn',
    art: 'bells',
  },
  {
    id: 'disc_04',
    trackNumber: 4,
    title: 'Santa Tell Me',
    artist: 'Ariana Grande',
    spotifyUri: 'spotify:track:7k3ohP9ZiGfhL6yD8oIPfk',
    spotifyUrl: 'https://open.spotify.com/track/7k3ohP9ZiGfhL6yD8oIPfk',
    vinylColor: '#F2C75C',
    labelColor: '#D9433D',
    personalMessage: 'nghe vuôi',
    art: 'santa',
  },
  {
    id: 'disc_05',
    trackNumber: 5,
    title: 'chẳng giống giáng sinh',
    artist: 'Lu, Willistic, datfitzx',
    spotifyUri: 'spotify:track:0cM5URUqqQTpJWonmdzF1J',
    spotifyUrl: 'https://open.spotify.com/track/0cM5URUqqQTpJWonmdzF1J',
    vinylColor: '#C9DCCB',
    labelColor: '#20543C',
    personalMessage: 'thật sự SG năm nay chẳng có miếng lạnh nào để tận hưởng Giáng Sing hic',
    art: 'wreath',
  },
  {
    id: 'disc_06',
    trackNumber: 6,
    title: 'Santa Baby',
    artist: 'Kylie Minogue',
    spotifyUri: 'spotify:track:5hslUAKq9I9CG2bAulFkHN',
    spotifyUrl: 'https://open.spotify.com/track/5hslUAKq9I9CG2bAulFkHN',
    vinylColor: '#252525',
    labelColor: '#F7F2E8',
    personalMessage: 'cậu đấy cậu đấy',
    art: 'sleigh',
  },
  {
    id: 'disc_07',
    trackNumber: 7,
    title: "It's the Most Wonderful Time of the Year",
    artist: 'Andy Williams',
    spotifyUri: 'spotify:track:6CMROH0r43Pot5yE955p2T',
    spotifyUrl: 'https://open.spotify.com/track/6CMROH0r43Pot5yE955p2T',
    vinylColor: '#F08A85',
    labelColor: '#F7F2E8',
    personalMessage: 'nhỉiii',
    art: 'candycane',
  },
  {
    id: 'disc_08',
    trackNumber: 8,
    title: 'Đắp Chăn Bông',
    artist: "nae & de'lay, Phùng Khánh Linh",
    spotifyUri: '',
    spotifyUrl: '',
    vinylColor: '#EFE7D6',
    labelColor: '#D9433D',
    personalMessage: 'nằm trong máy lạnh đắp chăn bông nghe bài nì',
    art: 'star',
  },
  {
    id: 'disc_09',
    trackNumber: 9,
    title: 'Christmas Through Your Eyes',
    artist: 'JVKE, Forrest Frank, ZVC',
    spotifyUri: 'spotify:track:2ONIOJPG3YywjkAtdkID2D',
    spotifyUrl: 'https://open.spotify.com/track/2ONIOJPG3YywjkAtdkID2D',
    vinylColor: '#3D7A5C',
    labelColor: '#F2C75C',
    personalMessage: 'là làm cho Baby list nhạc nì',
    art: 'gift',
  },
];
