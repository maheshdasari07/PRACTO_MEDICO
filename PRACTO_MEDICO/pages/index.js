import Link from 'next/link'
import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import useSWR from 'swr'

const fetcher = (url) => fetch(url).then(r => r.json())

export default function Home() {
  const [location, setLocation] = useState('Bangalore')
  const [query, setQuery] = useState('Dermatologist')

  const { data } = useSWR(`/api/doctors?location=${encodeURIComponent(location)}&q=${encodeURIComponent(query)}`, fetcher)

  return (
    <div className="page-root">
      <header className="hero">
        <h1>Your home for health</h1>
        <p>Find and book doctors nearby</p>
        <form className="search-form" onSubmit={(e)=>{e.preventDefault()}}>
          <SearchBar value={location} onChange={setLocation} placeholder="Location (eg: JP Nagar)"/>
          <SearchBar value={query} onChange={setQuery} placeholder="Search doctors, clinics..."/>
        </form>
      </header>

      <main className="content">
        <section>
          <h2>Results</h2>
          <div className="list">
            {data?.results?.map(doc => (
              <div key={doc.id} className="doctor-card">
                <div className="left"><img src={doc.avatar||'/avatar1.jpg'} alt="avatar" /></div>
                <div className="middle">
                  <h3>{doc.name}</h3>
                  <div>{doc.speciality} • {doc.experience}</div>
                  <div>{doc.clinic} • {doc.location}</div>
                </div>
                <div className="right">
                  <Link href={`/doctor/${doc.id}`}><button className="btn">View</button></Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">Built with Node.js + Next.js — Demo</footer>
    </div>
  )
}
