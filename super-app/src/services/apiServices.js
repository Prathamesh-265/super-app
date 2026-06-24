import axios from 'axios'

// ─── API Keys ───────────────────────────────────────────────────────────────
const WEATHER_KEY = import.meta.env.VITE_WEATHER_KEY || 'YOUR_OPENWEATHER_KEY'
const NEWS_KEY    = import.meta.env.VITE_NEWS_KEY    || 'YOUR_NEWS_KEY'
const TMDB_KEY    = import.meta.env.VITE_TMDB_KEY    || 'YOUR_TMDB_KEY'

// ─── Clients ─────────────────────────────────────────────────────────────────
const weatherClient = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
})

const newsClient = axios.create({
  baseURL: '/news-api/v2',
})

const tmdbClient = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
})

// ─── Weather ─────────────────────────────────────────────────────────────────
export const fetchWeatherByCity = async (city = 'Hyderabad') => {
  const { data } = await weatherClient.get('/weather', {
    params: { q: city, units: 'metric', appid: WEATHER_KEY },
  })
  return data
}

export const fetchWeatherByCoords = async (lat, lon) => {
  const { data } = await weatherClient.get('/weather', {
    params: { lat, lon, units: 'metric', appid: WEATHER_KEY },
  })
  return data
}

// ─── News ────────────────────────────────────────────────────────────────────
export const fetchTopHeadlines = async () => {
  try {
    const { data } = await newsClient.get('/top-headlines', {
      params: { language: 'en', pageSize: 10, apiKey: NEWS_KEY },
    })
    return data?.articles?.length ? data.articles : MOCK_NEWS
  } catch (err) {
    console.log(err)
    return MOCK_NEWS
  }
}

// ─── Movies (TMDB) ───────────────────────────────────────────────────────────
export const searchMoviesByGenre = async (genre) => {
  const { data } = await tmdbClient.get('/search/movie', {
    params: { query: genre, api_key: TMDB_KEY, page: 1 },
  })
  return (data.results || []).slice(0, 4).map((m) => ({
    imdbID: String(m.id),
    Title: m.title,
    Year: m.release_date?.split('-')[0],
    Poster: m.poster_path
      ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
      : 'N/A',
  }))
}

export const fetchMovieDetails = async (tmdbID) => {
  const { data } = await tmdbClient.get(`/movie/${tmdbID}`, {
    params: { api_key: TMDB_KEY, append_to_response: 'credits' },
  })
  return {
    Title: data.title,
    Year: data.release_date?.split('-')[0],
    Poster: data.poster_path
      ? `https://image.tmdb.org/t/p/w500${data.poster_path}`
      : 'N/A',
    Runtime: data.runtime ? `${data.runtime} min` : 'N/A',
    Genre: data.genres?.map((g) => g.name).join(', '),
    Plot: data.overview,
    imdbRating: data.vote_average?.toFixed(1),
    Director: data.credits?.crew?.find((c) => c.job === 'Director')?.name || 'N/A',
    Actors: data.credits?.cast?.slice(0, 4).map((a) => a.name).join(', '),
    Ratings: [
      { Source: 'TMDB', Value: `${data.vote_average?.toFixed(1)}/10` },
    ],
  }
}

// ─── Mock fallback news ───────────────────────────────────────────────────────
const MOCK_NEWS = [
  {
    title: 'Global Tech Summit Unveils Next-Gen AI Innovations',
    description: 'World leaders in technology gathered to showcase groundbreaking artificial intelligence advancements that promise to reshape industries across the globe.',
    urlToImage: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
    publishedAt: '2024-02-20T19:35:00Z',
    source: { name: 'TechCrunch' },
    url: '#',
  },
  {
    title: 'SpaceX Successfully Launches Next Starship Mission',
    description: 'The latest Starship test flight reached new milestones, bringing humanity one step closer to Mars colonization efforts.',
    urlToImage: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800&q=80',
    publishedAt: '2024-02-20T18:00:00Z',
    source: { name: 'Space News' },
    url: '#',
  },
  {
    title: 'Renewable Energy Hits Record Global Capacity',
    description: 'Solar and wind power combined now account for over 30% of global electricity generation, according to a landmark new report.',
    urlToImage: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&q=80',
    publishedAt: '2024-02-20T16:00:00Z',
    source: { name: 'Reuters' },
    url: '#',
  },
  {
    title: 'Olympic Committee Announces 2028 Los Angeles Schedule',
    description: 'Organizers released the full event schedule for the upcoming Los Angeles Olympics, featuring several new sports and record venue capacities.',
    urlToImage: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80',
    publishedAt: '2024-02-20T14:00:00Z',
    source: { name: 'ESPN' },
    url: '#',
  },
  {
    title: 'Breakthrough Cancer Research Shows Promising Results',
    description: 'Scientists have developed a new immunotherapy approach that has shown remarkable results in early clinical trials for multiple cancer types.',
    urlToImage: 'https://images.unsplash.com/photo-1576671081837-49000212a370?w=800&q=80',
    publishedAt: '2024-02-20T12:00:00Z',
    source: { name: 'Medical News Today' },
    url: '#',
  },
]