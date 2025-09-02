import React, { useState, useEffect } from 'react';

function App() {
  const [count, setCount] = useState(0);

  // Update document title whenever count changes
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div style={styles.container}>
      <h1>Counter with Title Update</h1>
      <p style={styles.counter}>Current Count: {count}</p>
      <div style={styles.buttonGroup}>
        <button onClick={() => setCount(count + 1)} style={styles.button}>Increment</button>
        <button onClick={() => setCount(count - 1)} style={styles.button}>Decrement</button>
        <button onClick={() => setCount(0)} style={styles.button}>Reset</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '50px',
    fontFamily: 'Arial, sans-serif'
  },
  counter: {
    fontSize: '24px',
    margin: '20px 0'
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px'
  },
  button: {
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer'
  }
};

export default App;