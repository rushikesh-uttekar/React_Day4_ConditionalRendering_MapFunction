import './App.css'
import Demo1 from './components/Demo1'
import Demo2 from './components/Demo2'
import MapFunction1 from './components/MapFunction';
import MapFunction2 from './components/MapFunction2';
import MapFunction3 from './components/MapFunction3';

function App() {
  
  let isLoggedin=true;

  return (
    <>
      <h1>React Day4</h1><hr/>

      {/* Conditional Rendering is the process of rendering differnet component(UI) or element
      depending on a condition.  */}

      {/* Ways to do conditional rendering
       1. Using if/else
       2. Ternary Operator (? :) 
      */}
      <h1>A.Condiditional Rendering</h1>
      1. if/else Conditional Rendering
      <Demo1/><br/>

      2. Ternary Operator (?:)
      <Demo2/>
      {isLoggedin?<h2>Login Successful...!!</h2>:<h2>Try Again</h2>}
      <br/>

      <h1>B.Map Function</h1>
      {/* In React, map() is used to loop over an array and return JSX elements to render lists dynamically */}
      <h3>1.Number Array Mapping</h3>
      <MapFunction1/>
      <h3>2.String Array Mapping</h3>
      <MapFunction2/>
      <h3>3.Object Array Mapping</h3>
      <MapFunction3/>
    </>
  )
}

export default App
