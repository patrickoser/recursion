import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const countDown = (n) => {
    if(n == 1) {
      console.log('1, Hooray!')
    } else {
      console.log(n)
      return countDown(n - 1)
    }
  }

  function regCountDown(n) {
    if (n <= 0) {
      console.log('Hooray!')
      return
    } else {
      console.log(n)
      regCountDown(n - 1)
    }
  }

  function factorial(n) {
    if (n == 1) {
      return 1
    } else {
      return n * factorial(n - 1)
    }
  }

  const example = (n) => n == 1 ? 1 : n * example(n - 1)

  function collatz(n) {
    if (n === 1) {
      return 1
    } else if(n % 2 === 0) {
      console.log('even: ', n)
      return collatz(n / 2)
    } else {
      console.log('odd: ', n)
      return collatz(3 * n + 1)
    }
  }

  // TOP recursion totalIntegers problem
  // My solution
  function totalIntegers(numbers, count = 0) {
    // Check if numbers is an object, if true assign its values back to numbers but now its normalized to an array.
    if (typeof numbers === "object") numbers = Object.values(numbers)

    // Filter all the numbers in numbers into their own array.
    const numsArr = numbers.filter((value) => {
      if (typeof value === "number") return value
    })

    // Add counts current state by the length of numsArr.
    count += numsArr.length

    // Map every value in numbers to otherArr, as long as value is of type 'object' and not null. 
    // flatMap() makes sure just the values are returned and not an array of arrays.
    const otherArr = numbers.flatMap((value) => {
      return typeof value === "object" && value !== null ? Object.values(value) : []
    })

    // If otherArr was returned any values then add count to totalIntegers(otherArr) for next recurive run.
    // Otherwise return count if otherArr is empty. This unwinds the callstack adding 'count + totalIntegers()',
    //  which is now => 'count + count'. Thus returning the total.
    return otherArr.length > 0 ? count + totalIntegers(otherArr) : count
  }

  // Their solution
  // The extra null check is required since typeof null === "object" evaluates to true
  const isObject = (value) => typeof value === 'object' && value !== null;

  const totalIntegers = function (obj) {
    let count = 0;

    if (!isObject(obj)) {
      return;
    }

    const elements = Object.values(obj);

    for (const el of elements) {
      if (Number.isInteger(el)) {
        count++;
      } else if (isObject(el)) {
        count += totalIntegers(el);
      }
    }
    return count;
  };

  // TOP recursion permutations problem
  // Their solution

  const permutations = function (array, index = 0, results = []) {
    if (index == array.length) {
      // We have formed a valid permutation.
  
      // the [...array] syntax is a way to clone the contents of the array.
      // because we do not want to pass a reference to the array, as that would mean
      // that each item in `results` will be the same item
      results.push([...array]);
      return results;
    }
  
    for (let i = index; i < array.length; i++) {
      // We use "destructuring assignment" here to swap the values of array[index] and array[i]
      //
      // More info: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment
      [array[index], array[i]] = [array[i], array[index]];
      permutations(array, index + 1, results);
      [array[index], array[i]] = [array[i], array[index]];
    }
  
    return results;
  };

  console.log(collatz(5))
  

  return (
    <>
      <button onClick={() => console.log(factorial(5))}>click</button>
    </>
  )
}

export default App
