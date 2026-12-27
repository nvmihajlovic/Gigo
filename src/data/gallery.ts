import type { Locale } from './site';

export const galleryImageFiles = [
  'img_4010_new.webp',
  'img_4152.webp',
  'img_4011.webp',
  'img_4103.webp',
  'img_4502.webp',
  'img_4154.webp',
  'img_4069.webp',
  'img_4517.webp',
  'dv709081.webp',
  'img_4067.webp',
  'img_4074.webp',
  'img_4505.webp',
  'dv71001.webp',
  'img_4155.webp',
  'dv70911.webp',
  'img_4527.webp',
  'dv713101.webp',
  'dv71314.webp',
  'dv71060.webp',
  'img_4569.webp',
  'dv713121.webp',
  'img_4537.webp',
  'img_4629.webp',
  'img_4542.webp',
  '1645625035516.webp',
  'img_4170.webp',
  'img_4611.webp',
  'img_4582.webp',
  'dv71066.webp',
  'dv71330.webp',
  'img_4486.webp',
  'img_4168.webp',
  'img_4598.webp',
  'img_4600.webp',
] as const;

export const galleryCopy = {
  sr: {
    eyebrow: 'Restoran Gigo',
    title: 'Galerija',
    description: 'Zavirite u restoran Gigo, osetite atmosferu naše sale i pogledajte domaća jela, roštilj i specijalitete iz sača.',
    galleryLabel: 'Fotografije restorana Gigo',
    photoAlt: 'Fotografija restorana Gigo broj',
    lightboxLabel: 'Pregled fotografija restorana Gigo',
    close: 'Zatvori fotografiju',
    previous: 'Prethodna fotografija',
    next: 'Sledeća fotografija',
  },
  en: {
    eyebrow: 'Restaurant Gigo',
    title: 'Gallery',
    description: 'Step inside Restaurant Gigo, get a feel for our dining room, and discover homestyle dishes, grilled favourites, and sač specialties.',
    galleryLabel: 'Photos of Restaurant Gigo',
    photoAlt: 'Photo of Restaurant Gigo, number',
    lightboxLabel: 'Restaurant Gigo photo viewer',
    close: 'Close photo',
    previous: 'Previous photo',
    next: 'Next photo',
  },
  ru: {
    eyebrow: 'Ресторан Gigo',
    title: 'Галерея',
    description: 'Загляните в ресторан Gigo, почувствуйте атмосферу нашего зала и познакомьтесь с домашними блюдами, грилем и угощениями из-под сача.',
    galleryLabel: 'Фотографии ресторана Gigo',
    photoAlt: 'Фотография ресторана Gigo, номер',
    lightboxLabel: 'Просмотр фотографий ресторана Gigo',
    close: 'Закрыть фотографию',
    previous: 'Предыдущая фотография',
    next: 'Следующая фотография',
  },
} satisfies Record<Locale, {
  eyebrow: string;
  title: string;
  description: string;
  galleryLabel: string;
  photoAlt: string;
  lightboxLabel: string;
  close: string;
  previous: string;
  next: string;
}>;
