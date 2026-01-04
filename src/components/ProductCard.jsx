import React from 'react'

const ProductCard = React.memo(function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
      <h4>{product.title}</h4>
      <div className="muted">{product.category}</div>
      <div className="muted">{product.stock > 0 ? 'In stock' : 'Out of stock'}</div>
      <div className="price">${product.price.toFixed(2)}</div>
      <div style={{ marginTop: 8 }} className="controls">
        <button className="btn small" onClick={() => onAdd(product)} disabled={product.stock <= 0}>Add to Cart</button>
      </div>
    </div>
  )
})

export default ProductCard
