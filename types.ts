
import { ReactNode } from 'react';

export interface Workshop {
  id: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  color: string;
  description: string;
  benefits: string[];
  structure: { title: string; text: string }[];
  details: {
    duration: string;
    participants: string;
    suitableFor: string;
  };
  imagePlaceholder: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
