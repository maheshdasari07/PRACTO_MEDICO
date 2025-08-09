const bcrypt = require('bcrypt')
const { signToken, setTokenCookie, prisma } = require('../../../lib/auth')

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { email, password } = req.body
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' })

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return res.status(401).json({ error: 'Invalid credentials' })

  const ok = await bcrypt.compare(password, user.password)
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' })

  const token = signToken(user)
  setTokenCookie(res, token)
  res.status(200).json({ user: { id: user.id, email: user.email, name: user.name } })
}
