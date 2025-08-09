import useSWR from 'swr'
import { useState } from 'react'
const fetcher = (url) => fetch(url).then(r=>r.json())

export default function Profile(){
  const { data, error } = useSWR('/api/auth/me', fetcher)
  const { data: bookingsData } = useSWR('/api/bookings', fetcher)

  if (error) return <div className="container">Not authenticated</div>
  if (!data) return <div className="container">Loading...</div>

  return (
    <div className="container">
      <h1>Welcome, {data.user.name || data.user.email}</h1>
      <h2>Your Bookings</h2>
      <ul>
        {bookingsData?.bookings?.map(b => (
          <li key={b.id}>{b.doctor.name} — {new Date(b.time).toLocaleString()} — {b.status}</li>
        ))}
      </ul>
    </div>
  )
}
