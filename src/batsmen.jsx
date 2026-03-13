import { useState } from "react"

//batsmen function
export default function Batsman(){
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);

    const handleSingle = () => {
        const newRuns = runs + 1;
        setRuns(newRuns)
    }
    const handleFour = () => {
        const newRuns = runs + 4;
        setRuns(newRuns)
    }
    const handleSix = ()=>{
        const newRuns = runs + 6;
        setRuns(newRuns)
        const updateSixes = sixes + 1;
        setSixes(updateSixes)
    }
    return(
        <div>
            <h2>Plyer: Bangladesh</h2>
            <p>Scoor: {runs}</p><br />
            <p >sixes: {sixes}</p>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}