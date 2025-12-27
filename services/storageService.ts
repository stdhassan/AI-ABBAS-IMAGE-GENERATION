
import { GeneratedImage, User } from "../types";

const IMAGES_KEY = 'abbas_ai_images';
const USERS_KEY = 'abbas_ai_users';

export const StorageService = {
  saveImage: (image: GeneratedImage) => {
    const images = StorageService.getImages(image.userId);
    images.unshift(image);
    localStorage.setItem(IMAGES_KEY, JSON.stringify(images));
  },

  getImages: (userId: string): GeneratedImage[] => {
    const raw = localStorage.getItem(IMAGES_KEY);
    if (!raw) return [];
    try {
      const all: GeneratedImage[] = JSON.parse(raw);
      return all.filter(img => img.userId === userId);
    } catch {
      return [];
    }
  },

  getUsers: (): User[] => {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  },

  saveUser: (user: User) => {
    const users = StorageService.getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
};
