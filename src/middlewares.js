// CORS middleware for JSON Server
module.exports = (req, res, next) => {
  // Allow requests from localhost:3000 (React app)
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
  
  // Allow specific HTTP methods
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  
  // Allow specific headers
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
};