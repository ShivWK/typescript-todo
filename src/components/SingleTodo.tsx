import React, { useEffect, useRef, useState } from 'react';
import type { Todo } from '../utils/model';
import { MdDelete, MdEdit, MdDone } from "react-icons/md";
import type { ChangeEvent, FormEvent } from '../utils/types';

type Props = {
    todo: Todo,
    todos: Todo[],
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>
}

const SingleTodo: React.FC<Props> = ({ todo, todos, setTodos }) => {
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editText, setEditText] = useState<string>(todo.todo);
    const inputRef = useRef<HTMLInputElement>(null)

    const markDone = (id: number) => {
        const newTodos = todos.map(todo => todo.id === id ? { ...todo, isDone: !todo.isDone } : todo);
        setTodos(newTodos);
    }

    const deleteHandler = (id: number) => {
        const newTodos = todos.filter(todo => todo.id !== id);
        setTodos(newTodos);
    }

    const editHandler = () => {
        if (!isEditing && !todo.isDone) {
            setIsEditing(true);
        }
    }

    const todoChangeHandler = (e: ChangeEvent) => {
        setEditText(e.target.value)
    }

    const editTodoHandler = (e: FormEvent, id: number) => {
        e.preventDefault();
        const newTodos = todos.map((todo) => {
            if (todo.id === id) {
                todo.todo = editText;
            }

            return todo
        })
        setIsEditing(false);
        setTodos(newTodos);
    }

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus()
        }
    }, [isEditing])

    return (
        <div>
            <form className='todos__single' onSubmit={(e) => editTodoHandler(e, todo.id)}>
                {
                    isEditing ? <input
                        ref={inputRef}
                        type='text'
                        value={editText}
                        className='todo__input'
                        onChange={todoChangeHandler}
                    ></input>
                        : todo.isDone
                            ? <s className='todos__single--text'>{todo.todo}</s>
                            : <span className='todos__single--text'>{todo.todo}</span>
                }
                <div className='icon__box'>
                    <span className='icon' onClick={() => editHandler()}><MdEdit /></span>
                    <span className='icon' onClick={() => deleteHandler(todo.id)}><MdDelete /></span>
                    <span className='icon' onClick={() => markDone(todo.id)}><MdDone /></span>
                </div>
            </form>
        </div>
    )
}

export default SingleTodo