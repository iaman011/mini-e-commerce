import React, { useMemo } from 'react'
import { useCartState, useCartDispatch } from '../context/CartContext'

function CartItem({ item, onRemove, onUpdate }){
  return (
    <div className="cart-item">
      <div style={{flex:1}}>
        <div style={{fontWeight:600}}>{item.title}</div>
        <div className="muted">${item.price.toFixed(2)}</div>
      </div>
      <div>
        <div className="qty">
          <button className="small" onClick={() => onUpdate(item.id, Math.max(1, item.qty - 1))}>-</button>
          <div>{item.qty}</div>
          <button className="small" onClick={() => onUpdate(item.id, Math.min(item.stock, item.qty + 1))}>+</button>
        </div>
        <div style={{marginTop:8}}>
          <button className="small" onClick={() => onRemove(item.id)}>Remove</button>
        </div>
      </div>
    </div>
  )
}

export default function Cart({ onClose }){
  const state = useCartState()
  const dispatch = useCartDispatch()

  const totalItems = useMemo(() => state.items.reduce((s,i)=>s+i.qty,0), [state.items])
  const totalPrice = useMemo(() => state.items.reduce((s,i)=>s + i.qty * i.price,0), [state.items])

  const handleRemove = (id) => dispatch({ type: 'REMOVE', payload: id })
  const handleUpdate = (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } })

  return (
    <div className="cart">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h3>Cart</h3>
        <div>
          {onClose && <button className="small" onClick={onClose}>Close</button>}
        </div>
      </div>
      {state.items.length === 0 ? (
        <div className="empty">Cart is empty</div>
      ) : (
        <div>
          {state.items.map(it => <CartItem key={it.id} item={it} onRemove={handleRemove} onUpdate={handleUpdate} />)}
          <div style={{marginTop:12}}>
            <div><strong>Total items:</strong> {totalItems}</div>
            <div><strong>Total price:</strong> ${totalPrice.toFixed(2)}</div>
            <div style={{marginTop:8}}>
              <button className="btn" onClick={() => dispatch({ type: 'CLEAR' })}>Clear cart</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
