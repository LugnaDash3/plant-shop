import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectTotalCount, selectTotalPrice, increment, decrement, removeItem } from '../features/cartSlice';
import { Link } from 'react-router-dom';

export default function Cart(){
  const items = useSelector(selectCartItems);
  const totalCount = useSelector(selectTotalCount);
  const totalPrice = useSelector(selectTotalPrice);
  const dispatch = useDispatch();

  const itemList = Object.values(items);

  return (
    <main className="cart-page">
      <h2>Your Cart</h2>
      <p>Total items: <strong>{totalCount}</strong></p>
      <p>Total cost: <strong>${totalPrice.toFixed(2)}</strong></p>

      {itemList.length === 0 && <p>Your cart is empty. <Link to="/products">Browse plants</Link>.</p>}

      {itemList.map(it => (
        <div key={it.id} className="cart-row">
          <img src={it.thumb} alt={it.name} />
          <div className="cart-info">
            <h4>{it.name}</h4>
            <p>Unit: ${it.price}</p>
            <div className="qty-controls">
              <button onClick={() => dispatch(decrement(it.id))}>-</button>
              <span>{it.quantity}</span>
              <button onClick={() => dispatch(increment(it.id))}>+</button>
            </div>
          </div>
          <div className="cart-actions">
            <button className="delete" onClick={() => dispatch(removeItem(it.id))}>Delete</button>
          </div>
        </div>
      ))}

      <div className="cart-footer">
        <button className="checkout" onClick={() => alert('Coming Soon')}>Checkout</button>
        <Link to="/products" className="btn">Continue Shopping</Link>
      </div>
    </main>
  )
}
