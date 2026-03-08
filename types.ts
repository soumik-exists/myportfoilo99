export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  link: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Review {
  id: number;
  clientName: string;
  clientRole: string;
  content: string;
  rating: number;
  avatarUrl: string;
}

export interface Settings {
  site_name: string;
  tagline: string;
  bio: string;
  profile_image: string;
  font_english: string;
  font_bangla: string;
  theme: 'dark' | 'light';
  whatsapp: string;
  facebook: string;
  instagram: string;
  behance: string;
  dribbble: string;
  location: string;
  email: string;
}
