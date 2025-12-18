
export interface NewsArticle {
  id: string;
  title: string;
  socialHeadline: string; 
  content: string;
  summary: string;
  proExample?: string; // เพิ่มตัวอย่างข่าวอ้างอิง
  category: string;
  status: 'draft' | 'published';
  createdAt: number;
  updatedAt: number;
  imageUrl?: string;
  sources: GroundingSource[];
  hashtags: string;
  reporter: string;
  referenceStyle?: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export type AppMode = 'editor' | 'research';
