import { useState } from "react";
export default function Batsman() {
    let[runs, setRuns] = useState(0);

    const handleSingle =() =>{
        const updateRuns = runs + 1;
        setRuns(updateRuns);
    }

    const handleSix = () =>{
        const updateRuns = runs + 6;
        setRuns(updateRuns);
    }

    return (
        <div>
            <h3>Player: Bangla Batsman</h3>
            {
                runs > 50 && <p>You score</p>
            }
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>singles</button>
            <button>Four</button>
            <button  onClick={handleSix}>Six</button>
        </div>
    )
}