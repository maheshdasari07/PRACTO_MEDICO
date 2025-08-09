const jwt = require('jsonwebtoken')
const cookie = require('cookie')
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret'

function signToken(user) {
  return jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' })
}

function setTokenCookie(res, token) {
  res.setHeader('Set-Cookie', cookie.serialize('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  }))
}

async function getUserFromReq(req) {
  const cookies = req.headers.cookie
  if (!cookies) return null
  const parsed = cookie.parse(cookies || '')
  const token = parsed.token
  if (!token) return null
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } })
    return user
  } catch (err) {
    return null
  }
}

module.exports = { signToken, setTokenCookie, getUserFromReq, prisma }
