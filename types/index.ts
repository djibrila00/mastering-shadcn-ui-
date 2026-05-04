export interface Chapter {
  id: string;
  title: string;
  description: string;
  icon: string;
  sections: Section[];
}

export interface Section {
  id: string;
  title: string;
  content: ContentBlock[];
}

export interface ContentBlock {
  type: 'paragraph' | 'heading' | 'code' | 'list' | 'callout' | 'divider' | 'quote';
  content?: string;
  language?: string;
  items?: string[];
  variant?: 'info' | 'warning' | 'success' | 'tip';
  title?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface NavItem {
  id: string;
  title: string;
  icon: string;
  href: string;
}
