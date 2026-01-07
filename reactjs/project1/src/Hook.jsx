import {useState} from 'react'

function Hook() {
    const [cal,setCal]=useState(0);
    const [name,setName]=useState("")

   
  return (
    <div>
      <button onClick={()=>setCal(cal+1)}>{cal}</button>
      <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
      <p>{name}</p>
    </div>
  )
}

export default Hook
