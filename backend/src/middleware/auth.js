const { createClient } = require('@supabase/supabase-js');

/**
 * Creates an authentication middleware with an optional Supabase client.
 * If no client is provided, it will use the real environment variables.
 */
function createAuthMiddleware(customSupabase) {
  const supabase = customSupabase || createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

  return async function authMiddleware(req, res, next) {
    try {
      // Get token from cookie or Authorization header
      const token = req.cookies?.supabase_access_token || req.headers.authorization?.split(' ')[1];
      if (!token) return res.status(401).json({ error: 'Missing auth token' });

      // Validate token with Supabase
      const { data, error } = await supabase.auth.getUser(token);
      if (error) return res.status(401).json({ error: error.message });

      req.user = data.user; // attach Supabase user to request
      next();
    } catch (err) {
      res.status(500).json({ error: 'Auth middleware failed' });
    }
  };
}

module.exports = createAuthMiddleware;