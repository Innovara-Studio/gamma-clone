export type LayoutType = 'single' | 'two-column' | 'hero' | 'blank';

export interface ThemeConfig {
  preset: 'minimal' | 'dark' | 'corporate' | 'creative';
  colors: { primary: string; secondary: string; background: string; text: string; };
  typography: { headingFont: string; bodyFont: string; scale: number; };
}

export interface DeckSettings {
  isPublic: boolean;
  shareToken?: string;
  allowComments: boolean;
}

export interface DeckMetadata {
  createdAt: string;
  updatedAt: string;
  viewCount: number;
  lastViewedAt?: string;
}
