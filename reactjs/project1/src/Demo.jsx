import React from 'react'
import './Demo.css'
import { value,value1 } from './data'
const Demo=()=>{
   const val=["apple","mango","orange"]
  const dd=[1,2,4,45]
  const out=[...val,...dd]
  const active =true;
  return (
    <div>
       
      <h1>welcome</h1>
      <p>{value}{value1}</p>
      <input type="text" name="" id="" />
      <ul>
        {
          val.map(data=>
            <li key={data}>{data}</li>
          )
        }
      </ul>
      <p>{out}</p>
      <input type="submit" className={(active==true)?"ok":"no"} value={(active==true)?"ok":"no"} />
    </div>
  )
}

export default Demo
