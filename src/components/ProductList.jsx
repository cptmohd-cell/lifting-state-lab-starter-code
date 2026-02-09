import React from 'react';

const ProductList = ({ addToCart }) => {
  const products = [
    { id: 1, name: '1969 Chevy Corvette 427', price: 46000 },
    { id: 2, name: '1970 Chevy Impala', price: 28000 },
    { id: 3, name: '1967 Ford Mustang GT', price: 40000 },
    { id: 4, name: '1965 Shelby Cobra', price: 55000 },
    { id: 5, name: '1971 Plymouth Barracuda', price: 32000 },
    { id: 6, name: '1968 Dodge Charger R/T', price: 45000 },
    { id: 7, name: '1966 Pontiac GTO', price: 30000 },
    { id: 8, name: '1969 Buick Skylark GS', price: 27000 },
    { id: 9, name: '1970 Oldsmobile 442', price: 35000 },
    { id: 10, name: '1967 AMC AMX', price: 25000 }
  ];

  return (
    <div className="product-list">
      <h2>Products</h2>
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
        {products.map((product) => (
          <div key={product.id} className="card" style={{ border: '1px solid #ccc', padding: '10px' }}>
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
