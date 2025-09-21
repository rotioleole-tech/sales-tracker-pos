import React from 'react'

export default function Receipt({ trx, template }){
  if(!trx) return <div className="text-sm text-gray-500">Belum ada transaksi</div>
  return (
    <div className="p-3 bg-white rounded shadow font-mono text-sm" style={{width: template?.paper === '58mm' ? 240 : 400}}>
      {template?.logo && <div className="flex justify-center mb-2"><img src={template.logo} alt="logo" style={{height:40}}/></div>}
      <div className="text-center font-bold">{template?.header || 'Nama Toko'}</div>
      <div className="text-xs text-center mb-2">{template?.sub || ''}</div>
      <hr />
      <div className="my-2">
        {trx.items.map(it=> (
          <div key={it.id} className="flex justify-between">
            <div>{it.name} x{it.qty}</div>
            <div>Rp{(it.price*it.qty).toLocaleString()}</div>
          </div>
        ))}
      </div>
      <hr />
      <div className="flex justify-between font-bold mt-2">
        <div>Total</div><div>Rp{trx.total.toLocaleString()}</div>
      </div>
      <div className="text-xs mt-2">Metode: {trx.method}</div>
      <div className="text-xs">Waktu: {new Date(trx.date).toLocaleString()}</div>
      <div className="text-center mt-3 text-xs">{template?.footer || 'Terima kasih'}</div>
    </div>
  )
}
