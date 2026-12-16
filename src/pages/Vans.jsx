import Header from './Header';
import React from "react"
import  '../server.js'
import { Link } from "react-router-dom";



export default function Vans(){
    const [vans, setVans] =React.useState([])
    React.useEffect(()=>{
        fetch("/api/vans")
        .then(res => res.json())
        .then(data => setVans(data.vans))
    }, [])

    const vanElements = vans.map(van=> (
        <div key={van.id} className="">
            <Link to={`/vans/${van.id}`}>
            <img src={van.imageUrl} />
            <div>
            <h3  className="font-bold text-3xl">{van.name}</h3>
            <p>${van.price}<span>/day</span></p>
            </div>
             <i className={`van-type ${van.type} selected`}>{van.type}</i>
             </Link>
        </div>
    ))
    return(
        <>
        <div className="gap-3">
        <Header />
        <h1 className="font-bold text-6xl pb-4">Explore our van option</h1>
           <div className="grid grid-cols-2 gap-4 ">
             {vanElements}
          </div>
         </div>
        </>
    )
}