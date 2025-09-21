import React, { useState, useEffect } from 'react'

const USERS_KEY = 'pos:users:v1'

function initUsers(){
  const raw = localStorage.getItem(USERS_KEY)
  if(!raw){
    const users = [
      { id:'u_owner', name:'Owner', role:'owner', pin:'0000' },
      { id:'u_admin', name:'Admin', role:'admin', pin:'1111' },
      { id:'u_kasir', name:'Kasir', role:'kasir', pin:'2222' }
    ]
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    return users
  }
  return JSON.parse(raw)
}

export default function Login({ onLogin }){
  useEffect(()=>{ initUsers() },[])
  const [pin, setPin] = useState('')
  function submit(){
    if(pin.length !== 4) return alert('Masukkan PIN 4 digit')
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    const user = users.find(u=>u.pin === pin)
    if(!user) return alert('PIN tidak ditemukan')
    onLogin(user)
  }
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-sm p-6 bg-white rounded shadow">
        <h2 className="text-xl font-bold mb-3">Login PIN</h2>
        <input value={pin} onChange={e=>setPin(e.target.value)} className="w-full p-2 border rounded mb-3" placeholder="PIN 4 digit" />
        <button onClick={submit} className="w-full py-2 bg-blue-600 text-white rounded">Masuk</button>
        <div className="text-xs text-gray-500 mt-3">Owner:0000 Admin:1111 Kasir:2222</div>
      </div>
    </div>
  )
}
