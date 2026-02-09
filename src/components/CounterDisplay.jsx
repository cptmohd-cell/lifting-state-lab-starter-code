import React from 'react';

const CounterDisplay = ({ count }) => {
  return (
    <div className="card">
        <h2>Count: {count}</h2>
    </div>
  );
};

export default CounterDisplay;
