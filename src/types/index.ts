export interface Note {
  filename: string;
  content: string;
  modified?: number;
}

export type View = 'list' | 'editor';
