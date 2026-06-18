import React, { useEffect, useState } from "react";
import { useRef } from "react";
const prev =() =>{
    const[count,setcount] = useState(0)
    const prevcount = useRef()
    console.log(prevcount)
    useEffect(() =>{
        prevcount.current = count
    },[count])
    return
    <div>
        <h1>To store previous value</h1>
        <p>count :{count}</p>
        <p> prevcount :{prevcount.current}</p>      
    </div>

}