import { data } from 'react-router-dom';
import { create } from 'zustand'

const useData = create((set, get) => ({
    data: [
        {
            id: 1,
            name: 'Sample Todo',
            completed: false,
            email: 'sample@example.com',
        },
        {
            id: 2,
            name: 'Sample Todo 2',
            completed: true,
            email: 'sample2@example.com',
        },
        {
            id: 3,
            name: 'Sample Todo 3',
            completed: false,
            email: 'sample3@example.com',
        }
    ]
}))

export default useData