import React, { useState } from 'react'
import QRCode from 'qrcode.react'

export default function Payment({ total, onComplete }){
  const [method, setMethod] = useState('cash')
  const [cash, setCash] = useState('')
  const change = Number(cash) - total
  function pay(){
    if(method === 'cash'){
      if(!cash || Number(cash) < total) return alert('Nominal tunai kurang')
      onComplete({ method:'cash', paid: Number(cash), change: Number(cash)-total })
    } else {
      // simulate QRIS success
      onComplete({ method:'qris', paid: total, change:0, qrisId: 'QR'+Date.now() })
    }
  }
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Pembayaran</h3>
      <div className="mb-2">
        <label className="mr-2">Metode:</label>
        <select value={method} onChange={e=>setMethod(e.target.value)} className="p-1 border rounded">
          <option value="cash">Tunai</option>
          <option value="qris">QRIS</option>
        </select>
      </div>

      {method === 'cash' ? (
        <div>
          <div className="mb-2">Total: <strong>Rp {total.toLocaleString()}</strong></div>
          <input value={cash} onChange={e=>setCash(e.target.value)} placeholder="Masukkan jumlah tunai" className="w-full p-2 border rounded mb-2" />
          <div className="mb-2">Kembalian: <strong>Rp {isNaN(change) ? 0 : change.toLocaleString()}</strong></div>
          <button onClick={pay} className="w-full py-2 bg-green-600 text-white rounded">Bayar (Tunai)</button>
        </div>
      ) : (
        <div>
          <div className="mb-2">Scan QR untuk bayar (simulasi)</div>
          <div className="flex justify-center mb-2"><QRCode value={'qris://pay/simulated/'+Date.now()} /></div>
          <button onClick={pay} className="w-full py-2 bg-green-600 text-white rounded">Selesai (QRIS)</button>
        </div>
      )}
    </div>
  )
}
