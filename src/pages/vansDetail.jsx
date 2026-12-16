
import React from "react";
import  {useParams } from "react-router-dom"
export default function VansDetail(){
    const params =useParams()
  const [vans, setVan] = React.useState(null)
        React.useEffect(()=> {
            fetch(`/api/vans/${params.id}`)
            .then(res => res.json())
            .then(data => setVan(data))

        }, [params.id])
    return(
        
        <h1>hello  from vans details </h1>
    )
}