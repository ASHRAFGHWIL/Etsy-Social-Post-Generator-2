import type React from 'react';

export interface Platform {
  id: string;
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  charLimit?: number;
  wordCountGuideline?: string;
  allowsLinks?: boolean;
}

export interface GeneratedPostContent {
    variations: string[];
}

export type GeneratedPosts = Record<string, GeneratedPostContent>;

export interface GroundingSource {
  web: {
    uri: string;
    title: string;
  };
}