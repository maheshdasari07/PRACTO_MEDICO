const bcrypt = require('bcrypt')
const { signToken, setTokenCookie, prisma } = require('../../../lib/auth')

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { email, password, name } = req.body
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' })

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return res.status(400).json({ error: 'User already exists' })

  const hashed = await bcrypt.hash(password, 12)
  const user = await prisma.user.create({ data: { email, password: hashed, name } })
  const token = signToken(user)
  setTokenCookie(res, token)
  res.status(201).json({ user: { id: user.id, email: user.email, name: user.name } })
}
