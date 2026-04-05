
import { Suspense } from 'react'
import './App.css'
import DaisyNev from './components/DaisyNev/DaisyNev'
import Navbar from './Navbar/Navbar'
import PricingOptions from './components/PricincyOptions/PricingOptions'

const pricingPromise = fetch('pricingData.json').then(res => res.json());

function App() {
  

  return (
    <>
      <header>
        {/* <Navbar></Navbar> */}
      <DaisyNev></DaisyNev>
      </header>
      <main>
        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
          <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
        </Suspense>
      </main>
    </>
  )
}

export default App
