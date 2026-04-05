import { Suspense } from 'react'
import './App.css'
import Countries from './components/Countries/Countries'
import Country from './components/Country/Country'

const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json())

function App() {
  return (
    <Suspense fallback={<p>Loading countries...</p>}>
      <Countries countriesPromise={countriesPromise} />
    </Suspense>
  )
}

export default App
/**
 * 1. inline css (style object)
 * 2.
 */