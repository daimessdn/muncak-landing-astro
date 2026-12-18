const defaultParagraphs = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc cursus eu ex nec volutpat. Aliquam consequat pulvinar elit ut maximus. Mauris luctus quam ut faucibus maximus. Proin sed dolor id augue ultricies viverra non eu augue. Pellentesque finibus libero leo, vitae cursus mauris consectetur quis. Mauris semper molestie justo, eu blandit metus rutrum ac. Aliquam pretium at est sit amet dapibus. Vestibulum rhoncus eu leo dignissim hendrerit. Proin hendrerit, mi nec dictum varius, elit lacus auctor nisi, ut consectetur nulla mi a nisi. Quisque sed est quis libero hendrerit sodales quis sed est. Nunc ultrices felis a faucibus ullamcorper.",
  "Ut dui sapien, elementum nec libero luctus, vestibulum auctor augue. Quisque efficitur, neque sed rhoncus tempus, odio velit rutrum mauris, in vestibulum urna libero nec erat. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Donec fermentum elit erat, id semper dolor viverra at. Curabitur in iaculis mi. Donec finibus libero ex, quis vulputate velit molestie id. Fusce vel lorem neque. Sed vestibulum ut purus et varius. Maecenas neque neque, venenatis eget arcu a, placerat efficitur leo. Curabitur nec consequat dolor. Etiam vitae ligula tristique, facilisis mi et, laoreet nibh. Morbi ac pharetra tellus. Praesent pellentesque odio augue, feugiat vehicula dolor efficitur sed. Pellentesque nec ligula tristique, mattis nunc at, lobortis orci.",
  "Ut dui sapien, elementum nec libero luctus, vestibulum auctor augue. Quisque efficitur, neque sed rhoncus tempus, odio velit rutrum mauris, in vestibulum urna libero nec erat. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Donec fermentum elit erat, id semper dolor viverra at. Curabitur in iaculis mi. Donec finibus libero ex, quis vulputate velit molestie id. Fusce vel lorem neque. Sed vestibulum ut purus et varius. Maecenas neque neque, venenatis eget arcu a, placerat efficitur leo. Curabitur nec consequat dolor. Etiam vitae ligula tristique, facilisis mi et, laoreet nibh. Morbi ac pharetra tellus. Praesent pellentesque odio augue, feugiat vehicula dolor efficitur sed. Pellentesque nec ligula tristique, mattis nunc at, lobortis orci.",
  "Ut dui sapien, elementum nec libero luctus, vestibulum auctor augue. Quisque efficitur, neque sed rhoncus tempus, odio velit rutrum mauris, in vestibulum urna libero nec erat. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Donec fermentum elit erat, id semper dolor viverra at. Curabitur in iaculis mi. Donec finibus libero ex, quis vulputate velit molestie id. Fusce vel lorem neque. Sed vestibulum ut purus et varius. Maecenas neque neque, venenatis eget arcu a, placerat efficitur leo. Curabitur nec consequat dolor. Etiam vitae ligula tristique, facilisis mi et, laoreet nibh. Morbi ac pharetra tellus. Praesent pellentesque odio augue, feugiat vehicula dolor efficitur sed. Pellentesque nec ligula tristique, mattis nunc at, lobortis orci.",
];

export const featuredArticles = {
  main: {
    slug: "promo-gajian-bulan-ini-ke-puncak-makin-murah",
    title: "Promo Gajian Bulan Ini, Ke Puncak Makin Murah",
    image: "/assets/img/article1.webp",
    author: "Admin Muncak",
    authorAvatar: "/assets/img/author1.png",
    date: "21 Juli 2024",
    href: "/articles/promo-gajian-bulan-ini-ke-puncak-makin-murah",
    paragraphs: defaultParagraphs,
  },
  secondary: [
    {
      className: "article-2",
      slug: "tempat-yang-cocok-untuk-beli-oleh-oleh-di-puncak",
      title: "Tempat yang Cocok untuk Beli Oleh-Oleh di Puncak",
      author: "Admin Muncak",
      authorAvatar: "/assets/img/author1.png",
      date: "17 Juli 2024",
      href: "/articles/tempat-yang-cocok-untuk-beli-oleh-oleh-di-puncak",
      paragraphs: defaultParagraphs,
    },
    {
      className: "article-3",
      slug: "wisata-di-puncak-yang-bisa-jadi-tempat-belajar-study-tour",
      title:
        "Wisata di Puncak yang Bisa Jadi Tempat Belajar, Cocok untuk Study Tour",
      author: "Admin Muncak",
      authorAvatar: "/assets/img/author1.png",
      date: "14 Juli 2024",
      href: "/articles/wisata-di-puncak-yang-bisa-jadi-tempat-belajar-study-tour",
      paragraphs: defaultParagraphs,
    },
  ],
};

export const articlesList = [
  {
    id: 1,
    slug: "wisata-di-puncak-yang-bisa-jadi-tempat-belajar-study-tour",
    title:
      "Wisata di Puncak yang Bisa Jadi Tempat Belajar, Cocok untuk Study Tour",
    excerpt:
      "Banyak loh lokasi wisata yang bisa dikunjungi untuk tujuan belajar. Yuk dibaca.",
    image: "/assets/img/article1.webp",
    author: "Admin Muncak",
    authorAvatar: "/assets/img/author1.png",
    date: "20 Juli 2024",
    timestamp: "2024-07-20",
    category: "information",
    href: "/articles/wisata-di-puncak-yang-bisa-jadi-tempat-belajar-study-tour",
    paragraphs: defaultParagraphs,
  },
  {
    id: 2,
    slug: "rekomendasi-villa-keluarga-di-puncak-view-pegunungan",
    title: "Rekomendasi Villa Keluarga di Puncak dengan View Pegunungan",
    excerpt:
      "Bingung mencari penginapan nyaman untuk rombongan keluarga di akhir pekan? Simak daftarnya.",
    image: "/assets/img/article1.webp",
    author: "Admin Muncak",
    authorAvatar: "/assets/img/author1.png",
    date: "18 Juli 2024",
    timestamp: "2024-07-18",
    category: "information",
    href: "/articles/rekomendasi-villa-keluarga-di-puncak-view-pegunungan",
    paragraphs: defaultParagraphs,
  },
  {
    id: 3,
    slug: "promo-gajian-bulan-ini-ke-puncak-makin-murah",
    title: "Promo Gajian Bulan Ini, Ke Puncak Makin Murah",
    excerpt:
      "Manfaatkan potongan harga spesial untuk paket liburan 2H1M dan 4H3M bulan ini.",
    image: "/assets/img/article1.webp",
    author: "Admin Muncak",
    authorAvatar: "/assets/img/author1.png",
    date: "21 Juli 2024",
    timestamp: "2024-07-21",
    category: "promo",
    href: "/articles/promo-gajian-bulan-ini-ke-puncak-makin-murah",
    paragraphs: defaultParagraphs,
  },
  {
    id: 4,
    slug: "diskon-rombongan-study-tour-sekolah-ke-puncak",
    title: "Diskon Rombongan Study Tour Sekolah ke Puncak",
    excerpt:
      "Penawaran harga khusus untuk kegiatan edukasi siswa lengkap dengan transportasi dan pemandu.",
    image: "/assets/img/article1.webp",
    author: "Admin Muncak",
    authorAvatar: "/assets/img/author1.png",
    date: "15 Juli 2024",
    timestamp: "2024-07-15",
    category: "promo",
    href: "/articles/diskon-rombongan-study-tour-sekolah-ke-puncak",
    paragraphs: defaultParagraphs,
  },
];

const combinedArticles = [
  featuredArticles.main,
  ...featuredArticles.secondary,
  ...articlesList,
];

export const allArticles = Array.from(
  new Map(combinedArticles.map((item) => [item.slug, item])).values(),
);
