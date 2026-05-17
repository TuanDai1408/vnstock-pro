export enum MarketStatus {
  OPEN = 'OPEN',
  CLOSED = 'CLOSED',
}

export interface StockInfo {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  avgCost?: number;
  qty?: number;
  pl?: number;
  sector?: string;
  pe?: number;
  marketCap?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content?: string;        // full article body (paragraphs separated by \n\n)
  category: string;
  source: string;
  time: string;
  date?: string;           // e.g. "15/05/2026"
  author?: string;
  readTime?: string;       // e.g. "3 phút đọc"
  imageUrl?: string;
  tags?: string[];
  relatedSymbols?: string[]; // stock symbols mentioned
}
