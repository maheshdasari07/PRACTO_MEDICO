import { useRouter } from 'next/router'
import useSWR from 'swr'
import { useState } from 'react'

const fetcher = (url) => fetch(url).then(r=>r.json())

export default function DoctorPage(){
  const router = useRouter()
  const { id } = router.query
  const { data } = useSWR(id ? `/api/doctors?id=${id}` : null, fetcher)
  const doc = data?.results?.[0]
  const [time, setTime] = useState('')
  const [msg, setMsg] = useState('')

  async function book(){
    const res = await fetch('/api/bookings', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ doctorId: id, time }) })
    const j = await res.json()
    if (!res.ok) setMsg(j.error||'Failed')
    else setMsg('Booked!')
  }

  if (!doc) return <div className="container">Loading...</div>
  return (
    <div className="container">
      <h1>{doc.name}</h1>
      <div>{doc.speciality} • {doc.experience}</div>
      <div>{doc.clinic} • {doc.location}</div>
      <div>Fee: ₹{doc.fee}</div>
      <div style={{marginTop:12}}>
        <input type="datetime-local" value={time} onChange={e=>setTime(e.target.value)} />
        <button className="btn" onClick={book}>Book Appointment</button>
      </div>
      {msg && <div style={{marginTop:8}}>{msg}</div>}
    </div>
  )
}
