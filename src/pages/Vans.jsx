
import React from "react"
import '../server.js'
import { Link } from "react-router-dom";

export default function Vans() {
    const [vans, setVans] = React.useState([])
    
    React.useEffect(() => {
        fetch("/api/vans")
            .then(res => res.json())
            .then(data => setVans(data.vans))
    }, [])

   
    const typeColors = {
        simple: "bg-[#E17654]",
        rugged: "bg-[#115E59]", 
        luxury: "bg-[#161616]"
    }

    const vanElements = vans.map(van => (
        <div key={van.id} className="flex flex-col">
            <Link to={`/vans/${van.id}`}>
            
                <img 
                    src={van.imageUrl} 
                    alt={van.name}
                    className="w-full h-48 object-cover rounded-md mb-3" 
                />
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-xl">{van.name}</h3>
                    <p className="font-semibold text-lg text-right">
                        ${van.price}<span className="block text-xs font-normal">/day</span>
                    </p>
                </div>
                
                <i className={`inline-block not-italic capitalize text-white text-sm font-medium px-4 py-1.5 rounded-md ${typeColors[van.type] || "bg-gray-500"}`}>
                    {van.type}
                </i>
            </Link>
        </div>
    ))

    return (
        <div className="bg-[#FFF7ED] min-h-screen px-6 pb-12">
            
            <h1 className="font-bold text-3xl py-6">Explore our van options</h1>
            <div className="grid grid-cols-2 gap-6">
                {vanElements}
            </div>
        </div>
    )
}
