
import './App.css'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h3>React Code</h3>
      <Developer name="jahid" tech="JS"></Developer>
      <Developer name="pavel" tech="python"></Developer>
      <Developer name="sanu" tech="Java"></Developer>
    </>
  )
}
function Developer(props){
  console.log(props)
  return (
    <div>
      <h3>Technology : {name}</h3>
      <h3>logo: {name}</h3>
      <h3>Pavelo Gf nai:{name}</h3>
    </div>
  )

}
export default App
