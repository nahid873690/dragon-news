import {useState } from "react";

export default function batsman() {
    let[runs, setRuns] = useState(0);

    const handleSingle = () =>{
        const updateRuns = runs + 1;
        setRuns(updateRuns);
    }

    const handleSix = () =>{
        const updateRuns = runs + 6;
        setRuns(updateRuns);
    }
    return(
        <div>
            <h3>Player : bangla Batsman</h3>
            {
                runs > 50 && <p>Your Score</p>
            }
            <h1>Score : {runs}</h1>
            <button onClick={handleSingle}>Singles</button>
            <button>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}