import React, { createContext, useContext, useEffect, useReducer } from 'react'

const CartStateContext = createContext(null)
const CartDispatchContext = createContext(null)

const initialState = { items: [] }

function cartReducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return { ...state, items: action.payload }
    case 'ADD': {
      const item = action.payload
      const exists = state.items.find(i => i.id === item.id)
      if (exists) {
        return {
          ...state,
          items: state.items.map(i => i.id === item.id ? { ...i, qty: Math.min(i.qty + item.qty, i.stock) } : i)
        }
      }
      return { ...state, items: [...state.items, item] }
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) }
    case 'UPDATE_QTY':
      return { ...state, items: state.items.map(i => i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i) }
    case 'CLEAR':
      return { ...state, items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('mini_ecom_cart')
      if (raw) dispatch({ type: 'INIT', payload: JSON.parse(raw) })
    } catch (e) {}
  }, [])

  useEffect(() => {
    try { localStorage.setItem('mini_ecom_cart', JSON.stringify(state.items)) } catch (e) {}
  }, [state.items])

  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateContext.Provider value={state}>
        {children}
      </CartStateContext.Provider>
    </CartDispatchContext.Provider>
  )
}

export function useCartState() { return useContext(CartStateContext) }
export function useCartDispatch() { return useContext(CartDispatchContext) }
