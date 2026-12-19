// Add only approved local assets. Keep participant identifiers out of captions.
export type Photo = { src: `/assets/${string}`; alt: string };
export type Video = {
  src: `/assets/${string}`;
  captions: `/assets/${string}`;
  title: string;
};
export interface Album {
  title: string;
  story: string;
  photos: Photo[];
  videos: Video[];
}
export const albums: Album[] = [];
export const news = [
  {
    title: 'Cuộc thi ảnh gia đình',
    description: 'Nhà có Tết – Tim có Quê hương 2027',
    path: '/thong-tin/#contest',
  },
  {
    title: 'Lịch hội xuân dự kiến',
    description: '16.01.2027 · Gardenia Resort, UAE',
    path: '/thong-tin/#program',
  },
];
