export interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: string;
  language: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  title: string;
  description: string;
  cover_image: string;
  estimated_hours: number;
  created_at: string;
}

export interface Module {
  id: string;
  course_id: string;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  title: string;
  description: string;
  order: number;
}

export interface Content {
  id: string;
  module_id: string;
  data: VocabularyData | GrammarData | SpeakingData | ListeningData;
  order: number;
}

export interface VocabularyData {
  word: string;
  meaning: string;
  pronunciation: string;
  example: string;
}

export interface GrammarData {
  rule: string;
  explanation: string;
  examples: { sentence: string; translation: string }[];
  exercises: { question: string; options: string[]; answer: number }[];
}

export interface SpeakingData {
  text: string;
  audio_url?: string;
}

export interface ListeningData {
  audio_url: string;
  text: string;
  questions: { question: string; options: string[]; answer: number }[];
}

export interface Progress {
  id: string;
  user_id: string;
  course_id: string;
  module_id: string;
  completed_count: number;
  accuracy: number;
  last_studied_at?: string;
  created_at: string;
}

export interface Achievement {
  id: string;
  user_id: string;
  badge_id: string;
  unlocked_at: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
}

export interface Post {
  id: string;
  user_id: string;
  user?: User;
  content: string;
  likes_count: number;
  created_at: string;
  liked?: boolean;
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  user?: User;
  content: string;
  created_at: string;
}

export interface Like {
  id: string;
  post_id: string;
  user_id: string;
  created_at: string;
}

export type Language = 'english' | 'japanese' | 'korean';

export type Level = 'beginner' | 'intermediate' | 'advanced';
