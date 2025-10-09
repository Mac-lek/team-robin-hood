const { createClient } = require('@supabase/supabase-js');
const { User } = require("../models");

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
      if (error || !data?.user) return res.status(401).json({ error: "Invalid or expired token" });

      // Fetch matching user from DB using Supabase ID or email
      const dbUser = await User.findOne({
        where: { supabaseId: data.user.id },
        attributes: ["id", "email", "accountType", "firstName", "lastName"]
      });

      if (!dbUser) {
        return res.status(403).json({ error: "User not found in database" });
      }

      req.user = {
        id: dbUser.id,
        email: dbUser.email,
        accountType: dbUser.accountType,
        name: `${dbUser.firstName} ${dbUser.lastName}`
      };

      next();
    } catch (err) {
      console.error("Auth middleware error:", err);
      res.status(500).json({ error: "Authentication failed" });
    }
  };
}

module.exports = createAuthMiddleware;