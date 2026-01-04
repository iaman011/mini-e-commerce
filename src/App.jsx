import React, { useState } from 'react'
import { CartProvider, useCartState } from './context/CartContext'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

function AppInner(){
  const [open, setOpen] = useState(false)
  const cart = useCartState()
  const total = (cart?.items || []).reduce((s,i)=>s+i.qty,0)

  return (
    <div className="app">
      <div className="header">
        <h2>Mini E-Commerce</h2>
        <div className="topbar">
          
          <button className="btn" onClick={() => setOpen(v=>!v)}>
            Cart {total > 0 ? `(${total})` : ''}
          </button>
        </div>
      </div>
      <ProductList />
      {open && <Cart onClose={() => setOpen(false)} />}
    </div>
  )
}

export default function App(){
  return (
    <CartProvider>
      <AppInner />
    </CartProvider>
  )
}
