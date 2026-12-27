// Vercel serverless function. Keeps the API keys on the server.
// Public: anyone can use the site. Environment variables: TMDB_API_KEY, OMDB_API_KEY (optional)

const TMDB_PATHS = /^\/(configuration|discover\/movie|search\/movie|movie\/\d+)$/;
const TMDB_PARAMS = ['query', 'page', 'sort_by', 'include_adult', 'primary_release_date.gte',
  'primary_release_date.lte', 'primary_release_year', 'append_to_response'];

module.exports = async (req, res) => {
  const { TMDB_API_KEY, OMDB_API_KEY } = process.env;
  const q = req.query;
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'GET only' });
  if (!TMDB_API_KEY) return res.status(500).json({ error: 'Set TMDB_API_KEY in Vercel, then redeploy.' });
  if (q.service === 'status') return res.status(200).json({ ok: true, omdb: !!OMDB_API_KEY });

  let url;
  if (q.service === 'tmdb' && TMDB_PATHS.test(q.path || '')) {
    url = new URL('https://api.themoviedb.org/3' + q.path);
    TMDB_PARAMS.forEach(k => { if (q[k] !== undefined) url.searchParams.set(k, q[k]); });
    url.searchParams.set('api_key', TMDB_API_KEY);
  } else if (q.service === 'omdb' && OMDB_API_KEY && /^tt\d+$/.test(q.i || '')) {
    url = new URL('https://www.omdbapi.com/');
    url.searchParams.set('i', q.i);
    url.searchParams.set('apikey', OMDB_API_KEY);
  } else {
    return res.status(400).json({ error: 'Request not allowed.' });
  }
  try {
    const r = await fetch(url);
    const data = await r.json();
    // Let Vercel's cache answer repeat requests, which saves the daily OMDb allowance
    if (r.status === 200 && data.Response !== 'False')
      res.setHeader('Cache-Control', `public, max-age=0, s-maxage=${q.service === 'omdb' ? 86400 : 3600}`);
    return res.status(r.status).json(data);
  } catch {
    return res.status(502).json({ error: 'The movie service could not be reached.' });
  }
};
