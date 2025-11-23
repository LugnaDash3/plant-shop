import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectTotalCount } from '../features/cartSlice';
import { FaShoppingCart } from 'react-icons/fa';

export default function Header(){
  const total = useSelector(selectTotalCount);
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">Green Grove</Link>
        <nav>
          <Link to="/products">Products</Link>
          <Link to="/cart" className="cart-link">
            <FaShoppingCart />
            <span className="cart-count">{total}</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
