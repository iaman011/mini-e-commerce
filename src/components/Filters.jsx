import React, { useMemo } from 'react'

export default function Filters({ products, search, setSearch, category, setCategory, sort, setSort, clear }) {
  const categories = useMemo(() => {
    const s = new Set(products.map(p => p.category))
    return ['', ...Array.from(s)]
  }, [products])

  return (
    <div className="filters">
      <input placeholder="Search products" value={search} onChange={e => setSearch(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        {categories.map(c => <option key={c} value={c}>{c || 'All categories'}</option>)}
      </select>
      <select value={sort} onChange={e => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="asc">Price: Low - High</option>
        <option value="desc">Price: High - Low</option>
      </select>
      <button className="btn small" onClick={clear}>Clear</button>
    </div>
  )
}
