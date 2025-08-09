const { prisma, getUserFromReq } = require('../../../lib/auth')

module.exports = async function handler(req, res) {
  const user = await getUserFromReq(req)
  if (!user) return res.status(401).json({ error: 'Not authenticated' })

  if (req.method === 'GET') {
    const bookings = await prisma.booking.findMany({ where: { userId: user.id }, include: { doctor: true } })
    return res.status(200).json({ bookings })
  }

  if (req.method === 'POST') {
    const { doctorId, time } = req.body
    if (!doctorId || !time) return res.status(400).json({ error: 'doctorId and time required' })
    const booking = await prisma.booking.create({ data: { userId: user.id, doctorId: Number(doctorId), time: new Date(time) } })
    return res.status(201).json({ booking })
  }

  res.status(405).end()
}
