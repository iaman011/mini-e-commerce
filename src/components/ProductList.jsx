import React, { useCallback, useEffect, useMemo, useState } from 'react'
import ProductCard from './ProductCard'
import Filters from './Filters'
import useDebounce from '../hooks/useDebounce'
import { useCartDispatch } from '../context/CartContext'

function applyAllFilters(items, { q, category, sort }){
  let res = items
  if (q) res = res.filter(p => p.title.toLowerCase().includes(q.toLowerCase()))
  if (category) res = res.filter(p => p.category === category)
  if (sort === 'asc') res = res.slice().sort((a,b)=>a.price-b.price)
  if (sort === 'desc') res = res.slice().sort((a,b)=>b.price-a.price)
  return res
}

function ProductGrid({ products, onAdd }){
  if (!products.length) return <div className="empty">No products found</div>
  return (
    <div className="grid">
      {products.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
    </div>
  )
}

const MemoProductGrid = React.memo(ProductGrid)

export default function ProductList(){
  const [all, setAll] = useState([])
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('')
  const debouncedQ = useDebounce(q, 300)
  const dispatch = useCartDispatch()

  useEffect(() => {
    let mounted = true
    fetch('https://dummyjson.com/products?limit=20')
      .then(r=>r.json())
      .then(data => {
        if (!mounted) return
        const mapped = data.products.map(p=>({
          id: p.id,
          title: p.title,
          price: Number(p.price),
          category: p.category,
          stock: p.stock ?? (p.rating ? 10 : 0)
        }))
        setAll(mapped)
      }).catch(()=>{
        setAll([])
      })
    return ()=> mounted = false
  }, [])

  const onAdd = useCallback((product) => {
    dispatch({ type: 'ADD', payload: { id: product.id, title: product.title, price: product.price, qty: 1, stock: product.stock } })
  }, [dispatch])

  const clear = useCallback(()=>{ setQ(''); setCategory(''); setSort('') }, [])

  const filtered = useMemo(() => applyAllFilters(all, { q: debouncedQ, category, sort }), [all, debouncedQ, category, sort])

  return (
    <div>
      <Filters products={all} search={q} setSearch={setQ} category={category} setCategory={setCategory} sort={sort} setSort={setSort} clear={clear} />
      <MemoProductGrid products={filtered} onAdd={onAdd} />
    </div>
  )
}
