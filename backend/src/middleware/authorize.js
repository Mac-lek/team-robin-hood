// src/middleware/authorize.js
function authorize(allowedTypes = []) {
  if (typeof allowedTypes === "string") {
    allowedTypes = [allowedTypes];
  }

  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (allowedTypes.length && !allowedTypes.includes(req.user.accountType)) {
      return res.status(403).json({ message: "Forbidden: insufficient account type" });
    }

    next();
  };
}

module.exports = authorize;
