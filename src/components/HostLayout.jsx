
import  React  from "react";
import { NavLink , Outlet } from "react-router-dom"

export default function HostLayout(){
    return (
        <>
        <nav className="flex gap-4 style-none">
            <NavLink to="/host className={({isActive})=> isActive ? "font-bold text-red-700 tracking-tight" : "hover:underline hover:text-black"}">Dashboard</NavLink>

            <NavLink to="/host/income className={({isActive})=> isActive ? "font-bold text-red-700 tracking-tight" : "hover:underline hover:text-black"}">Income</NavLink>

            <NavLink to="/host/reviews className={({isActive})=> isActive ? "font-bold text-red-700 tracking-tight" : "hover:underline hover:text-black"}">Reviews</NavLink>
        </nav>
         <Outlet />
        </>
    )
}