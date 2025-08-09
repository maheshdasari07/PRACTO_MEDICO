const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  // Clear existing
  await prisma.booking.deleteMany().catch(()=>{})
  await prisma.doctor.deleteMany().catch(()=>{})
  await prisma.user.deleteMany().catch(()=>{})

  // create demo doctors
  const docs = [
    {
      name: 'Dr. Sheelavathi Natraj',
      speciality: 'Dermatologist',
      experience: '21 years',
      clinic: 'Sapphire Skin And Aesthetics Clinic',
      location: 'Bangalore',
      fee: 800,
      ratingPercent: 94,
      reviews: 1506,
      avatar: '/avatar1.jpg',
      availableToday: true
    },
    {
      name: 'Dr. Rahul Mehta',
      speciality: 'Dermatologist',
      experience: '8 years',
      clinic: 'Skin Care Centre',
      location: 'Bangalore',
      fee: 500,
      ratingPercent: 88,
      reviews: 320,
      avatar: '/avatar2.jpg',
      availableToday: true
    },
    {
      name: 'Dr. Priya Sharma',
      speciality: 'Pediatrician',
      experience: '10 years',
      clinic: 'Happy Kids Clinic',
      location: 'Jayanagar',
      fee: 600,
      ratingPercent: 92,
      reviews: 410,
      avatar: '/avatar3.jpg',
      availableToday: false
    }
  ]

  for (const d of docs) {
    await prisma.doctor.create({ data: d })
  }

  // create demo user
  const bcrypt = require('bcrypt')
  const hashed = await bcrypt.hash('Test@1234', 12)
  await prisma.user.create({ data: { email: 'demo@practo.test', password: hashed, name: 'Demo User' } })

  console.log('Seeding finished.')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
