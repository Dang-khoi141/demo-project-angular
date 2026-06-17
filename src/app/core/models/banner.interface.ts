export interface Banner {
  id: string;
  imageUrl: string;
  linkUrl?: string;
  title?: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}