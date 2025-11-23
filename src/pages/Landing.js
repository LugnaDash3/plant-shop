import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing(){
  return (
    <main className="landing">
      <div className="landing-inner">
        <h1>Welcome to Green Grove</h1>
        <p className="lead">We bring houseplants to your home — carefully selected, sustainably shipped.</p>
        <Link to="/products" className="btn">Get Started</Link>
      </div>
    </main>
  )
}
