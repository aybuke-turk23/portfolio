// Arayüz metinleri. Bir dile eklenen anahtar diğerinde yoksa `npm run check` hata verir.
const tr = {
  title: 'Yazılım Mühendisliği Öğrencisi',
  description:
    'Fırat Üniversitesi Yazılım Mühendisliği öğrencisinin projeleri ve gelişim yolculuğu.',
  skip: 'İçeriğe geç',
  switchTo: 'English',
  portraitAlt: 'Portre fotoğrafı',
  lead: 'Web uygulamaları, yapay zekâ ve gömülü sistemler üzerine projeler geliştiriyorum.',
  about: 'Fırat Üniversitesi Yazılım Mühendisliği 3. sınıf öğrencisiyim.',
  github: 'GitHub profilim',
  projects: 'Projeler',
  projectsIntro: 'Web uygulamaları, yapay zekâ ve gömülü sistemler üzerine çalışmalarım.',
  projectDetails: 'Projeyi incele',
  projectSource: 'Kaynak kodu',
  projectLive: 'Canlı demo',
  backToProjects: 'Projelerime dön',
  availableForWork: 'Yeni projeler ve iş birlikleri için açık',
  exploreProjects: 'Projeleri keşfet',
  timeline: 'Deneyim ve yolculuk',
  timelineIntro: 'Eğitim, staj ve topluluk çalışmalarımın kısa bir özeti.',
  current: 'Devam ediyor',
  certificates: 'Sertifikalar',
  certificatesIntro: 'Tamamladığım eğitim ve sertifika kayıtları.',
  allProjects: 'Tümü',
  filterProjects: 'Projeleri filtrele',
};

const en: typeof tr = {
  title: 'Software Engineering Student',
  description:
    'Projects and progress of a Software Engineering student at Fırat University.',
  skip: 'Skip to content',
  switchTo: 'Türkçe',
  portraitAlt: 'Portrait photo',
  lead: 'I build projects in web applications, artificial intelligence and embedded systems.',
  about: 'I am a third-year Software Engineering student at Fırat University.',
  github: 'My GitHub profile',
  projects: 'Projects',
  projectsIntro: 'Selected work in web applications, artificial intelligence and embedded systems.',
  projectDetails: 'View project',
  projectSource: 'Source code',
  projectLive: 'Live demo',
  backToProjects: 'Back to projects',
  availableForWork: 'Open to new projects and collaborations',
  exploreProjects: 'Explore projects',
  timeline: 'Experience and journey',
  timelineIntro: 'A brief overview of my education, internship and community work.',
  current: 'Current',
  certificates: 'Certificates',
  certificatesIntro: 'My completed education and certificate records.',
  allProjects: 'All',
  filterProjects: 'Filter projects',
};

export const ui = { tr, en };
export type Lang = keyof typeof ui;
