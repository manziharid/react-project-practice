import { useState } from "react";
import { PlusCircle, Trash} from "lucide-react";


export default function Header() {
    
    const [count, setCount] = useState(0);
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("");

    
    
    const addTodo = () => {
        if(input.trim()){
            let nextId = count + 1
             setCount(nextId)
            setTodos([...todos, {id: nextId, text:input, completed: false}])
            setInput("")
        }
    }

    return (
        <div>
            <div className="flex items-center justify-center flex-col gap-6 mb-8">
                <h5 className="text-9xl font-bold text-gray-200 tracking-tight select-none pt-5">todos</h5>
            </div>
            <div className="flex items-center justify-center">
                <div className="flex items-center w-[595px] h-[50px] px-6 rounded-full shadow-md border border-gray-200 bg-white">
                    <input type="text" 
                       
                       value = {input}
                       onChange ={(e) => setInput(e.target.value)}
                      placeholder="Add todo..."  
                        className="w-full outline-none text-gray-600 placeholder-gray-400"
                    />

                    <button >
                        <PlusCircle className="text-teal-700 w-6 h-6" onClick = {addTodo} />
                    </button>

                </div>
            </div>
             
             <div className="flex justify-center mt-8">
                <ul className="w-[595px] ">
                    {todos.map((todo) => (
                <li
                        key ={todo.id}
                        className="flex items-center justify-between py-4 gap-4"
                        >
                     <div className="flex items-start gap-4 flex-grow">
                        <input type="checkbox" 
                        checked = {todo.completed}
                        onChange = {()=> setTodos(

                     todos.map((t)=>(t.id === todo.id ? {...t, completed : !t.completed }: t ))
                        )}
                                  className="w-4 h-4 mt-1.5 blue rounded border-gray-300"
                                />
                         <span className={`flex-grow text-lg  ${todo.completed ? "line-through text-gray-300" : "text-gray-600"}`}
                                >{todo.text}</span>
                            </div>

                    <button  onClick = {() => setTodos(todos.filter((t)=> t.id !== todo.id))}
                     className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-red-600 hover:bg-gray-200 shrink-0">
                        <Trash className="w-4 h-4" />
                    </button>
                </li>
                 ))}
                </ul>
             </div>
        </div>
    );
}
