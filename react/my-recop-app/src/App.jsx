
import './App.css'
import ToDo from './todo';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>React Core concepts</h1>
    <ToDo task="Learn React"></ToDo>
    </>
  )
}

// const {name, runs} = {name: 'tamim', runs: '500'}
export default App
