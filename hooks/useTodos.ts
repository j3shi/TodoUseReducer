import { v4 as uuidv4 } from 'uuid';
import { useReducer } from 'react';

export type Todo = {
    id: string
    text: string
    done: boolean
}

type Action = 
    | { type: "ADD"; payload: string }
    | { type: "TOGGLE"; payload: string }
    | { type: "REMOVE"; payload: string }


export function todosReducer(state: Todo[], action: Action): Todo[] {
    switch (action.type) {
        case "ADD":
            return [
                ...state,
                {
                    id: uuidv4(),
                    text: action.payload,
                    done: false
                }
            ]
        case "TOGGLE":
            return state.map(task =>
                task.id === action.payload
                ? { ...task, done: !task.done }
                : task
            )
        case "REMOVE":
            return state.filter(task => task.id !== action.payload)
        default:
            return state;
    }
}

export function useTodos() {
    const [tasks, dispatch] = useReducer(todosReducer, [])
    const addTask = (text: string) => {
        dispatch({ type: "ADD", payload: text })
    }
    const toggleTask = (id: string) => {
        dispatch({ type: "TOGGLE", payload: id })
    }
    const removeTask = (id: string) => {
        dispatch({ type: "REMOVE", payload: id })
    }

    return {
        tasks,
        addTask,
        toggleTask,
        removeTask,
    }
}
