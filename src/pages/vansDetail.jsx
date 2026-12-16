
import React from "react";
import  {useParams } from "react-router-dom"

import '../server.js'

export default function VansDetail(){
    const params =useParams()
  const [vans, setVan] = React.useState(null)
        React.useEffect(()=> {
            fetch(`/api/vans/${params.id}`)
            .then(res => res.json())
            .then(data => setVan(data.vans))

        }, [params.id])
    return(
        <div>
            
        <div className="">
             {vans ? (
                <div>
                    <img src={vans.imageUrl} />
                    <i className={`van-type ${vans.type}selected`}>{vans.type} </i>
                    <h2>{vans.name}</h2>
                    <p className=""><span>${vans.price}</span> /day</p>
                    <p>{vans.description}</p>
                    <button className="">Rent this van</button>
                </div> 

            ): <h2>Loading ... </h2>
            } 
             
        </div>
        </div>
    )
}