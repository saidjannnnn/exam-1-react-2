import { createSlice } from '@reduxjs/toolkit'

export interface CounterState {
    data: object,
}

const initialState: CounterState = {
    data: [
        {
            id: 1,
            name: 'Sample Todo',
            email: 'sample@example.com',
        },
        {
            id: 2,
            name: 'Sample Todo 2',
            email: 'sample2@example.com',
        },
        {
            id: 3,
            name: 'Sample Todo 3',
            email: 'sample3@example.com',
        }
    ]
}

export const TodoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        deleteUser: (state, { payload }) => {
            state.data = state.data.filter((e) => e.id !== payload)
        },
        editUser: (state, { payload }) => {
          state.data=  state.data.map((e) => e.id == payload.id ?{...e, ...payload} : e)
        },
        addUser: (state, { payload }) => {
            state.data.push(payload)
        },
        // change: (state, { payload }) => {
        //     state.data.map((e) => e.id == payload.id ? { ...e, completed: !payload })
        // }
    },
})

// Action creators are generated for each case reducer function
export const { deleteUser, editUser, addUser, change } = TodoSlice.actions

export default TodoSlice.reducer