
module.exports = (req, res, next) => {
  const visitorId = req.headers["x-visitor-id"]; 
  if (!visitorId) {
    return res.status(401).json({ error: "Guest visitorId is required" });
  }

  req.guestId = visitorId; // attach to request
  next();
};
