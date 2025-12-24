const New = (props) => {
    const data = [
        { "id": 1, "name": "priyanka" },
        { "id": 2, "name": "jo" },
        { "id": 3, "name": "rani" },
        { "id": 4, "name": "navi" }]
const val=[1,2,3,4]
const val2=[2,3,5]
const out=[...val,...val2,22,3,33]
const car = {
  brand: 'Ford',
  model: 'Mustang',
  color: 'red'
}

const car_more = {
  type: 'car',
  year: 2021, 
  color: 'yellow'
}
const result ={...car,...car_more}
console.log(result)
    return (
        <>
        <p>demo fun :{props.fun}</p>
        <h1>sdfsd {props.ff}</h1>
        <p>  {props.top}</p>
            <input type="text" />

            <ul>
                {
                    data.map((val,i,a) =>
                        <li key={val.id}>{val.name}**** {val.i} ***** {val.a}</li>
                    )
                }
            </ul>
            <h1>data : {out}</h1>
            
        </>
    )
}

export default New;