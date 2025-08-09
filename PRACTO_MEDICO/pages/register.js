import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Register(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [name,setName]=useState('')
  const [err,setErr]=useState('')
  const router = useRouter()

  async function submit(e){
    e.preventDefault()
    const res = await fetch('/api/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password,name})})
    const j = await res.json()
    if (!res.ok) setErr(j.error||'Failed')
    else router.push('/')
  }

  return (
    <div className="container">
      <h1>Register</h1>
      <form onSubmit={submit}>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn" type="submit">Register</button>
      </form>
      {err && <div style={{color:'red'}}>{err}</div>}
    </div>
  )
}
