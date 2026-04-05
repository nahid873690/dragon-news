import Counter from './Counter';
import './App.css'

function App() {
  
  function handleClick() {
    alert('I am clicked.')
  }
  
  const handleClick3 = () => {
    alert('NO ')
  }

  const handleClick5 = (num) =>{
    const newNum = num + 5;
    alert(newNum);
  }


  return (
    <>
      <h3>Vite + React</h3>

      <Counter></Counter>


      {/* <button onclick="handleClick()">Click Me</button> */}
      <button onClick={handleClick()}>Click Me</button>
      <button onClick={function handleClick2(){
        alert('clicked 2')
      }}>Click Me 2</button>

      <button onClick={handleClick}>Click Me3</button>
      <button onClick={() => alert('click 4')} >Click Me 4 </button>

      <button onClick={() => handleAdd5(10)}>Click Add 5 </button>
    </>
  )
}

export default App
