
export interface BeadColor {
  id: string;
  name: string;
  hex: string;
}

export interface BOMItem {
  colorId: string;
  count: number;
}

export interface GridResponse {
  grid: string[][]; // 2D array of Color IDs
  bom: BOMItem[];
  description: string;
}

export interface ProcessingState {
  status: 'idle' | 'loading' | 'success' | 'error';
  message?: string;
}
