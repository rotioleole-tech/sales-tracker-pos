import React from 'react'

export default function Cart({ cart, onAdd, onRemove, onClear }){
  const total = cart.reduce((s,i)=>s + i.price * i.qty, 0)
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Keranjang</h3>
      {cart.length === 0 ? <div className="text-sm text-gray-500">Keranjang kosong</div> : (
        <div>
          <ul>
            {cart.map(i => (
              <li key={i.id} className="flex justify-between items-center py-1 border-b">
                <div>
                  <div className="font-medium">{i.name}</div>
                  <div className="text-xs text-gray-500">Rp {i.price.toLocaleString()} x {i.qty}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={()=>onRemove(i.id)} className="px-2 py-1 bg-red-500 text-white rounded">-</button>
                  <button onClick={()=>onAdd(i)} className="px-2 py-1 bg-green-500 text-white rounded">+</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-3 font-bold">Total: Rp {total.toLocaleString()}</div>
          <div className="mt-3 flex gap-2">
            <button onClick={onClear} className="px-3 py-2 bg-gray-200 rounded">Bersihkan</button>
          </div>
        </div>
      )}
    </div>
  )
}
