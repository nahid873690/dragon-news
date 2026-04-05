
import './App.css'

function App() {

  return (
    <>
    <h3>React Core concept</h3>
    <Person></Person>
    <Student></Student>
    <Developer></Developer>
    </>
  )
}

function Person(){
  const age = 17;
  const name = 'Nahid';

  const personStyle = {
    color:'red',
    textAlign : 'right'
  }
  return(
    <p style={personStyle}>I am a person : {name} {age}</p>
  )
}
function Student(){
  return (
    <div className='student'>
      <p>Name: </p>
      <p>Dept:</p>
    </div>
  )
}

function Developer(){
  return (
    <div style={{
      border: '2px solid green',
      fontSize:'30px',
      backgroundColor:'red',
      borderRadius: '20px'
    }}>
      <h3>Developer : </h3>
      <p>Technology</p>
    </div>
  )
}
function Pet(){
  return (
    <p>Cat</p>
  )
}
export default App
