// updater function = A function passed as an argument to setSate() usually
//                  ex. setYear(arrow function)
//                  Allow for safe updates based on the previous state
//                  used with multiple state updates and asynchronous functions
//                  Good practice to use updater functions.

//you may also consider this an idea to use for your application pagination

import React, {useState} from 'react';

function Counter() {

    const [count, setCount] = useState(0);

    const increment = () => {
        //uses the CURRENT state to calculate the NEXT state.
        //set functions do not triger an update.
        // React batches together state updates for performance reasons.
        //NEXT state becomes the CURRENT state after an update.
        // you can use ("setCount(count + 1)" or "setCount(c => c + 1)")

        //taes the PENDING state to calculate the NEXT state.
        //React puts your updater function in a queue (waiting in line)
        //During the next render, it will call them in the same order.

        setCount(count + 1) ;
    }

    const decrement = () => {
        setCount(count - 1);
    }

    const reset = () => {
        setCount(0);
    }

    return (
        <div classNme="counter-container">
            <p className="count-display">{count}</p>
            <button className="counter-button" onClick={decrement}>Decrement</button>
            <button className="counter-button" onClick={reset}>Reset</button>
            <button className="counter-button" onClick={increment}>Increment</button>
        </div>
    )

}

export default Counter;