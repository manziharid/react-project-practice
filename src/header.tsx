
import { useState } from "react";
import { PlusCircle, Trash} from "lucide-react";


export default function Header() {
    
    const [count, setCount] = useState(0);
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("");

    let nextId = count + 1
    setCount(nextId)
    
    const addTodo = () => {
        if(input.trim()){
            setTodos([...todos, {id: nextId, text:input, completed: false}])
            setInput("")
        }
    }

    return (
        <div>
            <div className="flex items-center justify-center flex-col gap-6">
                <h5 className="text-9xl font-bold text-gray-300 tracking-tight select-none pt-5">todos</h5>
            </div>
            <div className="flex items-center justify-center">
                <div className="flex items-center w-[595px] h-[50px] px-5 rounded-full shadow-lg border border-gray-100">
                    <input type="text" 
                       
                       value = {input}
                       onChange ={(e) => setInput(e.target.value)}
                      placeholder="Add todo..."  
                        className="w-full outline-none"
                    />

                    <button >
                        <PlusCircle className="text-teal-700" onClick = {addTodo} />
                    </button>

                </div>
            </div>
             
             {/* <div className="flex justify-center mt-8">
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
        </div> */}
             <ul>
                todos.map((todo) => (
                    <li
                        key ={todo.id}
                        >
                            <input type="checkbox" 
                              checked = {todo.completed}
                              onChange = {()=> setTodos(

                                todos.map((t)=>(
                                    t.id === !todo.id ? {...t, completed : !t.completed }: t

                                ))
                              )}
                            />
                            <span
                            className={`flex-grow ${todo.completed ? "lign-through text-gray-300" : "text-gray-500"}`}
                            >{todo.text}</span>
                            <Trash  onClick = {() => setTodos(todos.filter((t)=> t.id !== todo.id))}/>
                    </li>
                ))
             </ul>
        </div>
    );
}
