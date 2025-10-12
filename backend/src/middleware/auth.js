const { createClient } = require('@supabase/supabase-js');

// Initialize the Supabase client once
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

/**
 * STRICT middleware: Enforces that a user must be logged in.
 * Use for protected routes like /dashboard, /my-reservations.
 */
exports.requireAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.supabase_access_token || req.headers.authorization?.split(' ')[1];
    
    // If no token, block the request immediately.
    if (!token) {
      return res.status(401).json({ message: 'Authentication required. Please log in.' });
    }

    const supabaseWithAuth = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY, {
      global: { headers: { Authorization: `Bearer ${token}` } },
    });

    const { data, error } = await supabaseWithAuth.auth.getUser();

    // If token is invalid, block the request.
    if (error) {
      return res.status(401).json({ message: 'Invalid or expired token.' });
    }

    // Attach user details to the request
    req.user = data.user;
    req.userId = data.user.id;
    
    next();
  } catch (err) {
    res.status(500).json({ error: 'Authentication middleware failed' });
  }
};


/**
 * OPTIONAL middleware: Identifies a user if a token is present, but allows guests.
 * Use for routes that have different logic for guests vs. users, like creating a reservation.
 */
exports.identifyUser = async (req, res, next) => {
  try {
    const token = req.cookies?.supabase_access_token || req.headers.authorization?.split(' ')[1];
    
    // If no token, it's a guest. Proceed without a user.
    if (!token) {
      return next();
    }

    const { data, error } = await supabase.auth.getUser(token);
    
    // If token is present but invalid, we can ignore it and treat them as a guest.
    if (!error && data.user) {
      req.user = data.user;
      req.userId = data.user.id;
    }
    
    next();
  } catch (err) {
    res.status(500).json({ error: 'User identification middleware failed' });
  }
};