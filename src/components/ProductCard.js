import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../features/cartSlice';
import { selectCartItems } from '../features/cartSlice';

export default function ProductCard({ product }){
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const isAdded = !!items[product.id];

  return (
    <div className="product-card">
      <img src={product.thumb} alt={product.name} />
      <h4>{product.name}</h4>
      <p className="price">${product.price}</p>
      <button onClick={() => dispatch(addItem(product))} disabled={isAdded}>{isAdded ? 'Added' : 'Add to Cart'}</button>
    </div>
  )
}
