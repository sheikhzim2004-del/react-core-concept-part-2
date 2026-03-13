import './App.css'
import Batsman from './batsmen'
import Counter from './counter'



function App() {

  function handleClick(){
    return alert('click successfull')
  }

  const handleClick3 = ()=>{
    return alert('click 3')
  }

  const handleClick5=(num)=>{
    const newNum = num + 10;
    alert(newNum);
  }
  return (
    <>
        <div>
          <h1>Get started</h1>

          <Batsman></Batsman>

          <Counter></Counter>


          <button onClick={handleClick}>Click Me</button>
          <button onClick={function handleClick2(){return alert('click2')}}>click 2</button>
          <button onClick={handleClick3}>click 3</button>
          <button onClick={()=>{return alert('click 4')}}>click 4</button>
          <button onClick={()=>handleClick5(5)}>click add 5</button>
        </div>
          
    </>
  )
}

export default App
