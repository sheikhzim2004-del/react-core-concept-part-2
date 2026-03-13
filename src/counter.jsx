import { useState } from "react"

export default function Counter(){
    const countStyle = {
        border: '2px solid blue',
        padding: '10px'
    }
    const [count, setCount] = useState(0)

    const handleBtn = () => {
        const newCount = count + 1
        setCount(newCount)
    }

    return(
        <div style={countStyle}>
            <h2>Count: {count}</h2>
            <button onClick={handleBtn}>Add count</button>
        </div>
    )
}