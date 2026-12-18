import React from "react";
import { useParams } from "react-router-dom";
import "../server.js";

export default function VansDetail() {
  const params = useParams();
  const [van, setVan] = React.useState(null);

  React.useEffect(() => {
    fetch(`/api/vans/${params.id}`)
      .then((res) => res.json())
      .then((data) => setVan(data.vans));
  }, [params.id]);

 
  const typeColors = {
    simple: "bg-[#E17654]",
    rugged: "bg-[#115E59]", 
    luxury: "bg-[#161616]",
  };

  return (
    <div className="min-h-screen bg-[#FFF7ED] px-6 py-10 flex justify-center">
      <div className="w-full max-w-lg">
        {van ? (
          <div className="flex flex-col items-start">
            
            <img
              src={van.imageUrl}
              alt={van.name}
              className="w-full max-w-sm mx-auto rounded-lg object-cover mb-8 shadow-sm"
            />

            
            <i
              className={`not-italic px-4 py-1.5 rounded text-white font-semibold capitalize text-sm mb-4 ${
                typeColors[van.type] || "bg-gray-600"
              }`}
            >
              {van.type}
            </i>

            
            <h2 className="text-3xl font-bold text-[#161616] mb-2">
              {van.name}
            </h2>

            <p className="text-xl text-[#161616] mb-4">
              <span className="font-bold">${van.price}</span>/day
            </p>

            <p className="text-[#161616] leading-relaxed mb-8">
              {van.description}
            </p>

            
            <button className="w-full bg-[#FF8C38] hover:bg-[#e57a29] text-white font-bold py-3 rounded-md transition-colors cursor-pointer">
              Rent this van
            </button>
          </div>
        ) : (
          <h2 className="text-2xl font-bold text-center">Loading...</h2>
        )}
      </div>
    </div>
  );
}
