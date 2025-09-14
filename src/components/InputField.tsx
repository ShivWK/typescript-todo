import "./styles.css"

interface Props {
    todo: string;
    setTodo: React.Dispatch<React.SetStateAction<string>>
}

const InputField: React.FC<Props> = ({ todo, setTodo }) => {

    const changeHandler: (e: React.ChangeEvent<HTMLInputElement>) => void = (e) => {
        setTodo(e.target.value)
    }

    return (
        <form className='input'>
            <input value={todo} onChange={changeHandler} className='input__box' type='text' placeholder='Enter a task'></input>
            <button className='input__submit' type='submit'>Go</button>
        </form>
    )
}

export default InputField