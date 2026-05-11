module.exports = (req, res, next) => {
  const key = req.headers['x-hashkey'] || req.query.hashkey;

  if (!process.env.HASHKEY) {
    return res.status(500).json({ error: 'HASHKEY is not configured' });
  }

  if (!key || key !== process.env.HASHKEY) {
    return res.status(401).json({ error: 'Invalid or missing hashkey' });
  }

  next();
};
