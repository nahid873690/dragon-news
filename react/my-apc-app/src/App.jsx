
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>React Core concept</h1>
    <ToDo task="Learn React" isDone={true} time={time}></ToDo>
    <ToDo task="Revise JS" isDone={false}></ToDo>
    <ToDo task="Take a shower" isDone={false} time="100"></ToDo>
    </>
  )
}

export default App
