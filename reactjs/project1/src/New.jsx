import React from 'react';

function New() {
    const words = ["apple", "mango", "orange"];
    const name="gopika";
    const array=[2,3,4,5];
    const array1=array.map(x=> x*2);
    const car={
        name:'xxx',
        color:'red',
        year:2000,
    }
    const car_more={
        type:'car',
        years:2000,
        colors:'yellow',
    }
       const mycar={...car,...car_more};
  
    return (
        <>
            <p>{name}</p>
            <ul>
                {words.map((item, index) => (
                <li key={index}>{item}</li>
        ))}
       
            </ul>
             {/* <p> i am {name}</p>
             <button type="button">red</button>
             <p>array1 value is {array1.join(",")}</p>
             <p>car name:{car.name}</p>
             <p>car color:{car.color}</p>
             <p>car year:{car.year}</p>
             <p>car-more:{car_more.type}</p>
             <p>car-mores:{car_more.year}</p>
             <p>car-moress:{car_more.color}</p> */}
             <ul>
                {Object.entries(mycar).map(([key,values])=>(

                    <li key={key}>
                    {key}:{values}
                    </li>
                )
                )}
             </ul>

        
        </>
);     
}

    export default New;