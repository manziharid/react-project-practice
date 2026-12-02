import  {Trash} from 'lucide-react';


export default function TodoList{
   

    return (
        <div className="flex justify-center mt-8">
        <div className="w-[595px]">
        
                    <div  className="flex items-center justify-between py-3">
                        <div className="flex items-center gap-4">
                            <input type="checkbox" className="w-4 h-4 cursor-pointer" />

                        </div>

                        <button
                            
                            className="text-red-800 hover:text-red-600"
                        >
                            <Trash strokeWidth={1} nonScalingStroke />
                        </button>

                    </div>
                

            </div>
        </div>
    );
}
