const rateLimitMap = new Map()

module.exports = function rateLimit(req, res, next) {
  const ip = req.ip
  const now = Date.now()

  const windowMs = process.env.RATE_LIMIT_WINDOW_MS || 60000
  const max = process.env.RATE_LIMIT_MAX || 5

  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, [])
  }

  const timestamps = rateLimitMap.get(ip).filter(t => now - t < windowMs)

  if (timestamps.length >= max) {
    return res.status(429).json({ message: "Trop de requêtes" })
  }

  timestamps.push(now)
  rateLimitMap.set(ip, timestamps)

  next()
}