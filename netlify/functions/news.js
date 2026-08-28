// Netlify Function: серверный прокси к NewsAPI.org
const API_KEY = process.env.NEWS_API_KEY || '5ffba39c380a4abaaa585234bd7a9eb6';

export default async (req) => {
  try {
    const url = new URL(req.url);
    const category = url.searchParams.get('category');
    const q = url.searchParams.get('q');

    let apiUrl;
    if (q) {
      apiUrl = https://newsapi.org/v2/everything?q=${encodeURIComponent(q)}&apiKey=${API_KEY};
    } else {
      apiUrl = https://newsapi.org/v2/top-headlines?country=us&category=${encodeURIComponent(category || 'general')}&apiKey=${API_KEY};
    }

    const response = await fetch(apiUrl);
    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ status: 'error', message: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const config = {
  path: '/.netlify/functions/news',
};
