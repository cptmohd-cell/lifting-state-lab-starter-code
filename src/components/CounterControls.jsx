import React from 'react';

const CounterControls = ({ handleIncrement, handleDecrement }) => {
  return (
    <div className="card">
        <button onClick={handleIncrement}>+</button>
        <button onClick={handleDecrement}>-</button>
    </div>
  );
};

export default CounterControls;
