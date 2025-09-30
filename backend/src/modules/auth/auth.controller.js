const { createClient } = require('@supabase/supabase-js');
const User = require("../../models/uer.model");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

exports.signup = async (req, res) => {
    try{
    const { email, password } = req.body;
        const { data, error } = await supabase.auth.signUp({
            email,
            password
        });
        if (error) {
            return res.status(400).json({ error: error.message });
        }
        res.status(201).json({ user: data.user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });
        if (error) {
            return res.status(401).json({ error: error.message });
        }
        res.cookie('supabase_access_token', data.session.access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // Use secure cookies in production
            maxAge: data.session.expires_in * 1000,
        });
        res.status(200).json({ message: 'Logged in successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.logout = async (req, res) => {
    try {
        const { error } = await supabase.auth.signOut();
        if (error) {
            return res.status(400).json({ error: error.message });
        }
        res.clearCookie('supabase_access_token');
        res.status(200).json({ message: 'Logged out successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
