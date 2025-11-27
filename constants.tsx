import type { Platform } from './types';
import { 
    PinterestIcon, FacebookIcon, InstagramIcon, TwitterIcon, 
    LinkedInIcon, TikTokIcon, YouTubeIcon, RedditIcon,
    QuoraIcon, VikiIcon
} from './components/icons';

export const PLATFORMS: Platform[] = [
  { id: 'pinterest', name: 'Pinterest', icon: PinterestIcon, charLimit: 500, wordCountGuideline: 'Short and descriptive, around 20-50 words.', allowsLinks: true },
  { id: 'facebook', name: 'Facebook', icon: FacebookIcon, charLimit: 63206, wordCountGuideline: 'Engaging and conversational, around 40-80 words is ideal, but can be longer.', allowsLinks: true },
  { id: 'instagram', name: 'Instagram', icon: InstagramIcon, charLimit: 2200, wordCountGuideline: 'Visually focused caption, aim for 30-60 words to be impactful before truncation.', allowsLinks: false },
  { id: 'twitter', name: 'Twitter (X)', icon: TwitterIcon, charLimit: 280, wordCountGuideline: 'Very concise and punchy, ideally under 40 words.', allowsLinks: true },
  { id: 'linkedin', name: 'LinkedIn', icon: LinkedInIcon, charLimit: 3000, wordCountGuideline: 'Professional and informative, around 50-150 words to provide value.', allowsLinks: true },
  { id: 'tiktok', name: 'TikTok', icon: TikTokIcon, charLimit: 300, wordCountGuideline: 'Very short and trendy, around 10-30 words. Focus on hashtags.', allowsLinks: false },
  { id: 'youtube', name: 'YouTube', icon: YouTubeIcon, charLimit: 5000, wordCountGuideline: 'The post is a video description. Create a compelling summary of about 100-200 words for the description field.', allowsLinks: true },
  { id: 'reddit', name: 'Reddit', icon: RedditIcon, charLimit: 40000, wordCountGuideline: 'Title is key. For the body, be informative and spark discussion, around 50-150 words.', allowsLinks: true },
  { id: 'quora', name: 'Quora', icon: QuoraIcon, charLimit: 5000, wordCountGuideline: 'The post is a question. Formulate a clear and concise question, around 15-30 words, that this product could answer.', allowsLinks: true },
  { id: 'viki', name: 'Viki', icon: VikiIcon, charLimit: 3000, wordCountGuideline: 'Engaging fan review or discussion. Focus on emotional connection, around 50-100 words.', allowsLinks: false },
];

export const CONTENT_STYLES = ['Educational', 'Entertaining', 'Promotional', 'Storytelling'];

export const CTA_STYLES = ['Direct', 'Benefit-Driven', 'Question-Based', 'Urgency/Scarcity', 'Soft/Engagement'];