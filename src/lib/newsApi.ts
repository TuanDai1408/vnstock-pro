/**
 * News API Service
 * 
 * Sử dụng Gemini AI để tạo tin tức phân tích thị trường dựa trên dữ liệu giá thực.
 * Kết hợp với dữ liệu biến động giá từ VNDirect API.
 */

import type { NewsItem } from '../types';
import { fetchIndices, fetchMultipleStocks } from './stockApi';

const GEMINI_API_KEY = (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) || '';
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

// Cache tin tức 15 phút
let _newsCache: { data: NewsItem[]; ts: number } | null = null;
const NEWS_CACHE_TTL = 15 * 60_000;

export async function fetchNews(): Promise<NewsItem[]> {
  // Check cache
  if (_newsCache && Date.now() - _newsCache.ts < NEWS_CACHE_TTL) {
    return _newsCache.data;
  }

  // Tạo tin tức từ dữ liệu giá thực (VNDirect API)
  try {
    const news = await generateBasicNews();
    if (news.length > 0) {
      _newsCache = { data: news, ts: Date.now() };
      return news;
    }
  } catch (e) {
    console.warn('News generation failed');
  }

  return [];
}

// Tạo tin tức từ Gemini AI dựa trên dữ liệu thị trường thực
async function generateNewsFromMarketData(): Promise<NewsItem[]> {
  if (!GEMINI_API_KEY) {
    return generateBasicNews();
  }

  // Lấy dữ liệu thị trường thực
  const [indices, stocks] = await Promise.all([
    fetchIndices(),
    fetchMultipleStocks(['FPT', 'VCB', 'HPG', 'VNM', 'MWG', 'VIC', 'TCB', 'BID']),
  ]);

  const marketContext = `
Dữ liệu thị trường chứng khoán Việt Nam hôm nay:
- ${indices.map(i => `${i.name}: ${i.value} (${i.percent})`).join('\n- ')}

Top cổ phiếu:
${stocks.map(s => `- ${s.symbol}: ${(s.price/1000).toFixed(1)} nghìn VND (${s.changePercent >= 0 ? '+' : ''}${s.changePercent}%)`).join('\n')}
`;

  const prompt = `Dựa trên dữ liệu thị trường chứng khoán Việt Nam thực tế dưới đây, hãy viết 6 bài tin tức ngắn bằng tiếng Việt. Mỗi bài gồm: title (tiêu đề hấp dẫn), summary (tóm tắt 1-2 câu), category (một trong: Thị trường, Doanh nghiệp, Vĩ mô, Trái phiếu).

${marketContext}

Trả về JSON array với format:
[{"title":"...","summary":"...","category":"...","source":"VNStock Pro AI"}]

Chỉ trả về JSON, không giải thích thêm.`;

  try {
    const res = await fetch(`${GEMINI_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 2000 },
      }),
    });

    if (!res.ok) throw new Error(`Gemini API error: ${res.status}`);
    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    // Parse JSON from response
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error('No JSON found in response');

    const articles = JSON.parse(jsonMatch[0]);
    const now = new Date();

    return articles.map((a: any, i: number) => ({
      id: `ai-${Date.now()}-${i}`,
      title: a.title,
      summary: a.summary,
      category: a.category || 'Thị trường',
      source: a.source || 'VNStock Pro AI',
      time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes() - i * 5).padStart(2, '0')}`,
      tags: [],
    }));
  } catch (e) {
    console.warn('Gemini news generation failed:', e);
    return generateBasicNews();
  }
}

// Tạo tin tức cơ bản từ dữ liệu giá (không cần AI)
async function generateBasicNews(): Promise<NewsItem[]> {
  const [indices, stocks] = await Promise.all([
    fetchIndices(),
    fetchMultipleStocks(['FPT', 'VCB', 'HPG', 'VNM', 'MWG', 'VIC', 'TCB', 'BID', 'ACB', 'VPB']),
  ]);

  const now = new Date();
  const timeStr = (offset: number) => {
    const d = new Date(now.getTime() - offset * 60000);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const news: NewsItem[] = [];

  // Tin 1: Tổng quan thị trường
  const vnIndex = indices.find(i => i.name === 'VN-Index');
  if (vnIndex) {
    news.push({
      id: `market-${Date.now()}-1`,
      title: `VN-Index ${vnIndex.isUp ? 'tăng' : 'giảm'} ${vnIndex.isUp ? '' : ''}${vnIndex.change} điểm, ${vnIndex.isUp ? 'vượt' : 'mất'} mốc ${parseFloat(vnIndex.value.replace(/,/g, '')).toFixed(0)} điểm`,
      summary: `Thị trường chứng khoán Việt Nam phiên gần nhất ghi nhận VN-Index đạt ${vnIndex.value} điểm (${vnIndex.percent}). HNX-Index: ${indices[1]?.value ?? 'N/A'} (${indices[1]?.percent ?? ''}).`,
      category: 'Thị trường',
      source: 'VNStock Pro',
      time: timeStr(5),
      tags: ['VN-Index', 'Thị trường'],
    });
  }

  // Tin 2-4: Cổ phiếu nổi bật
  const topGainers = stocks.filter(s => s.changePercent > 0).sort((a, b) => b.changePercent - a.changePercent);
  const topLosers = stocks.filter(s => s.changePercent < 0).sort((a, b) => a.changePercent - b.changePercent);

  if (topGainers.length > 0) {
    const top = topGainers[0];
    news.push({
      id: `stock-${Date.now()}-2`,
      title: `${top.symbol} dẫn đầu đà tăng với +${top.changePercent.toFixed(2)}%, giá đạt ${(top.price/1000).toFixed(1)} nghìn đồng`,
      summary: `Cổ phiếu ${top.name} (${top.symbol}) ghi nhận phiên tăng giá mạnh với khối lượng giao dịch ${top.volume} cổ phiếu, thu hút sự chú ý của nhà đầu tư.`,
      category: 'Doanh nghiệp',
      source: 'VNStock Pro',
      time: timeStr(15),
      tags: [top.symbol, 'Tăng giá'],
    });
  }

  if (topLosers.length > 0) {
    const bot = topLosers[0];
    news.push({
      id: `stock-${Date.now()}-3`,
      title: `${bot.symbol} chịu áp lực bán, giảm ${bot.changePercent.toFixed(2)}% trong phiên`,
      summary: `${bot.name} (${bot.symbol}) giảm xuống ${(bot.price/1000).toFixed(1)} nghìn đồng/cp với khối lượng ${bot.volume}, nhà đầu tư cần theo dõi vùng hỗ trợ.`,
      category: 'Doanh nghiệp',
      source: 'VNStock Pro',
      time: timeStr(25),
      tags: [bot.symbol, 'Giảm giá'],
    });
  }

  // Tin 4: Nhóm ngân hàng
  const banks = stocks.filter(s => ['VCB', 'TCB', 'BID', 'ACB', 'VPB'].includes(s.symbol));
  if (banks.length > 0) {
    const avgChange = banks.reduce((sum, s) => sum + s.changePercent, 0) / banks.length;
    news.push({
      id: `sector-${Date.now()}-4`,
      title: `Nhóm ngân hàng ${avgChange >= 0 ? 'khởi sắc' : 'phân hóa'}: ${banks.map(s => `${s.symbol} ${s.changePercent >= 0 ? '+' : ''}${s.changePercent.toFixed(1)}%`).join(', ')}`,
      summary: `Cổ phiếu ngân hàng ${avgChange >= 0 ? 'đồng loạt tăng điểm' : 'có sự phân hóa rõ rệt'} trong phiên giao dịch, phản ánh kỳ vọng về kết quả kinh doanh quý tới.`,
      category: 'Thị trường',
      source: 'VNStock Pro',
      time: timeStr(35),
      tags: ['Ngân hàng', 'VCB', 'TCB'],
    });
  }

  // Tin 5: Vĩ mô
  news.push({
    id: `macro-${Date.now()}-5`,
    title: `Thanh khoản thị trường ${vnIndex?.isUp ? 'cải thiện' : 'suy giảm'}, dòng tiền ${vnIndex?.isUp ? 'tích cực' : 'thận trọng'}`,
    summary: `Tổng giá trị giao dịch trên sàn HOSE phiên gần nhất cho thấy dòng tiền ${vnIndex?.isUp ? 'đang quay trở lại thị trường' : 'có dấu hiệu rút lui'}, nhà đầu tư nên ${vnIndex?.isUp ? 'tận dụng cơ hội' : 'cân nhắc phòng thủ'}.`,
    category: 'Vĩ mô',
    source: 'VNStock Pro',
    time: timeStr(45),
    tags: ['Thanh khoản', 'Dòng tiền'],
  });

  // Tin 6: Khuyến nghị
  if (topGainers.length >= 2) {
    news.push({
      id: `rec-${Date.now()}-6`,
      title: `Điểm nhấn phiên: ${topGainers.slice(0, 3).map(s => s.symbol).join(', ')} bứt phá, tín hiệu kỹ thuật tích cực`,
      summary: `Các mã ${topGainers.slice(0, 3).map(s => `${s.symbol} (+${s.changePercent.toFixed(1)}%)`).join(', ')} cho thấy xu hướng tăng ngắn hạn, nhà đầu tư có thể cân nhắc theo dõi.`,
      category: 'Thị trường',
      source: 'VNStock Pro',
      time: timeStr(55),
      tags: topGainers.slice(0, 3).map(s => s.symbol),
    });
  }

  return news;
}
