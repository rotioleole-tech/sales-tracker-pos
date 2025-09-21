import React, { useState, useEffect } from 'react'
import Login from './components/Login'
import menu from './data/menu'
import Cart from './components/Cart'
import Payment from './components/Payment'
import Receipt from './components/Receipt'

const TRANS_KEY = 'pos:transactions:v1'
const TEMPLATE_KEY = 'pos:receiptTemplate:v1'

function loadTemplate(){
  try{ return JSON.parse(localStorage.getItem(TEMPLATE_KEY)) }catch(e){}
  return { header:'Nama Toko', footer:'Terima kasih', paper:'58mm', logo:null }
}

export default function App(){
  const [user, setUser] = useState(null)
  const [cart, setCart] = useState([])
  const [lastTrx, setLastTrx] = useState(null)
  const [template, setTemplate] = useState(loadTemplate())

  useEffect(()=>{ localStorage.setItem(TEMPLATE_KEY, JSON.stringify(template)) },[template])

  function handleLogin(u){ setUser(u) }

  function addToCart(item){
    setCart(prev=>{
      const idx = prev.findIndex(x=>x.id === item.id)
      if(idx >= 0){ const copy = [...prev]; copy[idx].qty += 1; return copy }
      return [{...item, qty:1}, ...prev]
    })
  }
  function removeFromCart(id){
    setCart(prev=> prev.map(x=> x.id===id ? {...x, qty: x.qty-1} : x).filter(x=>x.qty>0))
  }
  function clearCart(){ setCart([]) }

  function completePayment(result){
    const trx = { id: 't'+Date.now(), items: cart, total: cart.reduce((s,i)=>s+i.price*i.qty,0), date: new Date().toISOString(), method: result.method, paid: result.paid, change: result.change }
    const raw = JSON.parse(localStorage.getItem(TRANS_KEY) || '[]')
    raw.unshift(trx)
    localStorage.setItem(TRANS_KEY, JSON.stringify(raw))
    // reduce stock if menu stored elsewhere (not in this simplified ZIP)
    setLastTrx({...trx})
    clearCart()
    alert('Pembayaran sukses!')
  }

  if(!user) return <Login onLogin={handleLogin} />

  return (
    <div className="min-h-screen p-4 bg-slate-50">
      <header className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold">Sales Tracker POS</h1>
          <div className="text-sm text-gray-500">Logged in as: {user.name} ({user.role})</div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={()=>{ setUser(null) }} className="px-3 py-2 bg-red-500 text-white rounded">Logout</button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <div className="bg-white p-3 rounded shadow mb-4">
            <h2 className="font-semibold mb-2">Daftar Menu</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {menu.map(m=> (
                <div key={m.id} className="border rounded p-2 bg-white">
                  <div className="font-medium">{m.name}</div>
                  <div className="text-sm text-gray-500">Rp {m.price.toLocaleString()}</div>
                  <button onClick={()=>addToCart(m)} className="mt-2 px-3 py-1 bg-blue-600 text-white rounded">Tambah</button>
                </div>
              ))}
            </div>
          </div>

          <Cart cart={cart} onAdd={addToCart} onRemove={removeFromCart} onClear={clearCart} />
        </div>

        <div>
          <Payment total={cart.reduce((s,i)=>s+i.price*i.qty,0)} onComplete={completePayment} />
          <div className="mt-4 bg-white p-3 rounded shadow">
            <h3 className="font-semibold mb-2">Nota Terakhir</h3>
            <Receipt trx={lastTrx} template={template} />
            <div className="mt-2">
              <label className="text-sm mr-2">Ukuran kertas:</label>
              <select value={template.paper} onChange={e=>setTemplate(t=>({...t,paper:e.target.value}))} className="p-1 border rounded">
                <option value="58mm">58mm</option>
                <option value="80mm">80mm</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
