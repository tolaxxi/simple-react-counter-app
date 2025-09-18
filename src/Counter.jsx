import './Counter.css';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import { RiResetLeftLine } from 'react-icons/ri';

const Counter = () => {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem('savedCount');
    if (savedCount !== null) {
      return Number(savedCount);
    } else {
      return 0;
    }
  });

  function handleIncrement() {
    setCount((c) => c + 1);
  }
  function handleDecrement() {
    setCount((c) => {
      return c > 0 ? c - 1 : c;
    });
  }
  function handleReset() {
    setCount(0);
  }

  useEffect(() => {
    const strCount = String(count);
    localStorage.setItem('savedCount', strCount);
  }, [count]);
  return (
    <section>
      <div className="container">
        <div className="display">
          <h1>{count}</h1>
        </div>
        <div className="btns">
          <button onClick={handleIncrement}>
            <FiPlus />
          </button>
          <button className="reset" onClick={handleReset}>
            <RiResetLeftLine />
          </button>
          <button onClick={handleDecrement}>
            <FiMinus />
          </button>
        </div>
      </div>
    </section>
  );
};
export default Counter;
