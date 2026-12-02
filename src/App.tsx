
import { useState } from 'react';
import Header from './header.tsx';
import TodoList from './TodoList.tsx';


export default function App() {

    return (
        <div className="min-h-screen w-full">

            <Header/>

            <TodoList
                todos={todos}
                onToggleTodo={toggleTodo}
                // onDeleteTodo={deleteTodo}
            />

        </div>
    );
}
