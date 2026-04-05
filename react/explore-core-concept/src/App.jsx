
import './App.css'

function App() {
  return (
    <>
     <h1>Ract Core concepts</h1>
     <Student></Student>
     <Student></Student>
     <Person></Person>
     <Developer name="Mozumder" tech="JS"></Developer>
     <Developer name="Rajon" tech="python"></Developer>
     <Developer name="Shabana" tech="java" ></Developer>
    </>
  )
}

function Person(){
  const age = 17;
  const name = 'Jolil';

  const personStyle = {
    color:'red'
  }
  return (
    <p style={personStyle}>I am a person : {name} {age}</p>
  )
}
function Student(){
  return (
    <div className='student'>
      <p>Name: </p>
      <p>Dept :</p>
    </div>
  )
}

function Developer(props){
  console.log(props)
  return(
    <div style={{
      border:'2px solid green',
      borderRadius:'20px'
    }}>
      <h3>Developer: {props.name}</h3>
      <p>Technology: {props.tech}</p>
    </div>
  )
}
export default App
