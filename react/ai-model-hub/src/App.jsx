
import './App.css'
import Banner from './component/NavBar/Banner'
import Model from './component/NavBar/Model'


import NavBar from './component/NavBar/Navbar'
import Footer from './Footer'

const getModels = async () =>{
  const res = await fetch("/models.json")
  return res.json()
}

const modelPromise  = getModels()
function App() {
  

  return (
    <>
      <NavBar></NavBar>
      <Banner></Banner>
      <Model modelPromise={modelPromise}></Model>
      <Footer></Footer>
    </>
  )
}

export default App
