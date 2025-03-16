import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  //Hooks control all the activity by itself. If we have counter value in 5 different places, and we want to update the value in JS it is very lengthy but in react by using hooks you can make it easily. thats why we use the hooks.
  //[counter , setCounter] => counter is the variable, and setCounter is the function which control the actions on the counter variable.
  const [counter , setCounter] = useState(5)

 // let Counter = 5;  

  const addValue = () => {
    console.log("Clicked", counter);
    setCounter(counter + 1)

  }

  const removeValue = () => {
    setCounter(counter - 1)
  }

  return (
    <>
      <h1>Chai aur Code</h1>
      <h2>Counter Value: {counter}</h2>

      <button
      onClick = {addValue}>Add Value</button><br />
      <button
      onClick={removeValue}>Remove Value</button>
      
      <footer>Footer: {counter}</footer>
    </>
  )
}

export default App
