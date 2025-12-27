
export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';
export type ImageSize = '1K' | '2K' | '4K';
export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

export interface User {
  id: string;
  email: string;
  username: string;
}

export interface GeneratedImage {
  id: string;
  userId: string;
  prompt: string;
  url: string; // Base64 or Object URL
  timestamp: number;
  size: ImageSize;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface Translation {
  title: string;
  description: string;
  generate: string;
  history: string;
  login: string;
  signup: string;
  logout: string;
  promptPlaceholder: string;
  uploadImage: string;
  selectSize: string;
  logoutConfirm: string;
  cancel: string;
  confirm: string;
  noHistory: string;
  download: string;
  generating: string;
  errorMessage: string;
  selectKey: string;
  billingLink: string;
}
