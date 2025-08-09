const { getUserFromReq } = require('../../../lib/auth')

module.exports = async function handler(req, res) {
  const user = await getUserFromReq(req)
  if (!user) return res.status(401).json({ error: 'Not authenticated' })
  res.status(200).json({ user: { id: user.id, email: user.email, name: user.name } })
}
