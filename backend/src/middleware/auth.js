const { createClient } = require('@supabase/supabase-js');
const { User } = require("../models");


// Initialize the Supabase client once
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

/**
 * STRICT middleware: Enforces that a user must be logged in.
 * It validates the token and fetches the user's profile from the local database.
 * Use for protected routes like /dashboard or any admin routes.
 */
exports.requireAuth = async (req, res, next) => {
  try {
    const token =
      req.cookies?.supabase_access_token ||
      req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Authentication required. Please log in.' });
    }

    // Validate Supabase session
    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data?.user) {
      console.error('Supabase auth failed:', error);
      return res.status(401).json({ message: 'Invalid or expired token.' });
    }
    console.log('🔑 Supabase user ID:', data?.user?.id);

    // Match user in your local DB
    const localUser = await User.findOne({
      where: { supabaseId: data.user.id }
    });

    if (!localUser) {
      return res.status(404).json({ message: 'User not found in local database.' });
    }

    req.supabaseId = data.user.id;
    req.user = localUser;
    req.userId = localUser.id;
    next();
  } catch (err) {
    console.error('Auth middleware error:', err);
    return res.status(500).json({ message: 'Authentication failed.' });
  }
};


/**
 * OPTIONAL middleware: Identifies a user if a token is present, but allows guests to proceed.
 * Use for routes that have different logic for guests vs. users, like creating a reservation.
 */
exports.identifyUser = async (req, res, next) => {
  try {
    const token = req.cookies?.supabase_access_token || req.headers.authorization?.split(' ')[1];
    
    // If no token, it's a guest. Proceed without a user object.
    if (!token) {
      return next();
    }

    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    // If token is present but invalid, ignore it and treat them as a guest.
    if (!error && user) {
      const localUser = await User.findOne({ where: { supabaseId: user.id } });
      
      if (localUser) {
        req.supabaseUser = user;
        req.localUser = localUser;
        req.userId = localUser.id; // Attach local ID
      }
    }
    
    next();
  } catch (err) {
    console.error("identifyUser middleware error:", err);
    res.status(500).json({ error: 'User identification middleware failed' });
  }
};


/**
 * AUTHORIZATION middleware: Checks if the authenticated user is an admin.
 * This middleware MUST be used AFTER requireAuth in the route definition.
 */
exports.isAdmin = (req, res, next) => {
  // Checks for the localUser object attached by requireAuth
  if (req.localUser && req.localUser.accountType === 'admin') {
    return next();
  }

  return res.status(403).json({ message: 'Forbidden. Administrator access required.' });
};