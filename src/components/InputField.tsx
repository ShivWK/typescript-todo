import "./styles.css";
import type { FormEvent } from "../utils/types";
import { useRef } from "react";

interface Props {
    todo: string;
    setTodo: React.Dispatch<React.SetStateAction<string>>;
    handleSubmit: (e: FormEvent) => void
}

const InputField: React.FC<Props> = ({ todo, setTodo, handleSubmit }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const changeHandler: (e: React.ChangeEvent<HTMLInputElement>) => void = (e) => {
        setTodo(e.target.value)
    }

    return (
        <form className='input' onSubmit={(e: FormEvent): void => {
            handleSubmit(e);
            inputRef.current?.blur();
        }}>
            <input ref={inputRef} value={todo} name="todo" onChange={changeHandler} className='input__box' type='text' placeholder='Enter a task'></input>
            <button className='input__submit' type='submit'>Go</button>
        </form>
    )
};

export default InputField