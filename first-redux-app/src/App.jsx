import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount } from "./redux/features/counter/counterSlice";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const incrementHandler = () =>{
    dispatch(increment())
  }
  const decrementHandler = () =>{
    dispatch(decrement())
  }

  const increment5 = () =>{
    dispatch(incrementByAmount(5))
  }
  return (
    <div className="h-screen flex flex-col items-center justify-center container">
      <div className="rounded-md shadow-lg p-8 flex flex-col items-center">
        <div className="my-3 flex flex-col items-center space-y-3">
          <h3 className="text-3xl font-bold">Counter App</h3>
          <p className="text-2xl font-bold">{count}</p>
        </div>
        <div className="flex gap-3 mt-3 flex-wrap">
          <button
          onClick={incrementHandler}
          className="px-4 py-3 rounded-lg text-white font-bold bg-green-600">
            increment(+)
          </button>
          <button
          onClick={decrementHandler}
          className="px-4 py-3 rounded-lg text-white font-bold bg-red-600">
            decrement(-)
          </button>
          <button
          onClick={increment5}
          className="px-4 py-3 rounded-lg text-white font-bold bg-cyan-500">
            decrement 5
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
