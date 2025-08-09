const { prisma } = require('../../../lib/auth')

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end()
  const { q = '', location = '' } = req.query
  const where = {
    AND: [
      q ? { speciality: { contains: q, mode: 'insensitive' } } : {},
      location ? { location: { contains: location, mode: 'insensitive' } } : {}
    ]
  }
  const results = await prisma.doctor.findMany({ where })
  res.status(200).json({ total: results.length, results })
}
