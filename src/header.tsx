
import { useState } from "react";
import { PlusCircle } from "lucide-react";


export default function Header() {

    }

    return (
        <div>
            <div className="flex items-center justify-center flex-col gap-6">
                <h5 className="text-9xl font-bold text-gray-200 tracking-tight select-none pt-5">todos</h5>
            </div>
            <div className="flex items-center justify-center">
                <div className="flex items-center w-[595px] h-[50px] px-5 rounded-full shadow-lg border border-gray-100">
                    <input type="text" placeholder="Add todo..."  
                        className="w-full outline-none"
                    />

                    <button >
                        <PlusCircle className="text-teal-700" />
                    </button>

                </div>
            </div>
        </div>
    );
}
