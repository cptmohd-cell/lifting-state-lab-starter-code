import React from 'react';

const CartSummary = ({ cartCount }) => {
  return (
    <div className="cart-summary" style={{ marginTop: '20px', borderTop: '2px solid #333', paddingTop: '10px' }}>
      <h2>Shopping Cart</h2>
      <p>Items in Cart: {cartCount}</p>
    </div>
  );
};

export default CartSummary;
