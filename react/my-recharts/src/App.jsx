
import axios from 'axios'
import './App.css'
import ResultsChart from './component/ResultsChart/ResultsChart'
import { Suspense } from 'react';
import MarksChart from './component/MarksChart/MarksChart';

function App() {
 const markspromise = axios.get('marksDaata.json');

  return (
    <>
     <main>
      <Suspense fallback={<sapn className="loading loading-spinner loading-lg"></sapn>}>
        <MarksChart></MarksChart>
      </Suspense>
      <ResultsChart markspromise={markspromise}></ResultsChart>
     </main> 
    </>
  )
}

export default App
