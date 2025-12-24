import React from 'react'
import pic from './assets/food3.jpg'
import New from './New'
import './App.css'

function App() {
  const a=10;
  const name ="priya"
  const back=true
  return (
    <>
    <div>
      <p>Lorem, ipsum dolor.
      </p>
      <img src={pic} alt=""  className="picture" style={{width:"200px",height:"300px"}}/>
<p>name : {name}</p>
<p>number : {a}</p>

<button className={(back==true?"red":"normal")}>{back==true?"red color":"normal color"}</button>
    </div>
    <New fun="just" ff="aaa" top="hello"/>
  </>
  )
}

export default App
