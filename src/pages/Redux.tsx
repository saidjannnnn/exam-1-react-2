import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../store/store'
import { addUser, deleteUser, editUser } from '../reducer/TodoSlice'
import { useFormik } from 'formik'
import { useState } from 'react'
import * as Yup from 'yup';
const SignupSchema = Yup.object().shape({
    name: Yup.string()
        .min(2, 'Too Short!')
        .max(50, 'Too Long!')
        .required('Required'),
    email: Yup.string().email('Invalid email').required('Required'),
});

const Redux = () => {
    const [open, setOpen] = useState(false)
    const [openEdit, setOpenEdit] = useState(false)
    const [idx, setIdx] = useState(null)
    const { data } = useSelector((state: RootState) => state.todo)
    const dispatch = useDispatch()
    const formik = useFormik({
        initialValues: {
            name: '',
            email: "",
        },
        validationSchema: SignupSchema,
        onSubmit: (value) => {
            console.log(value);
            if (idx) {
                dispatch(editUser({ ...value, id: idx }))
                setOpenEdit(false)
                formik.resetForm()
                console.log({ ...value, id: idx });
            } else {
                dispatch(addUser({ ...value, id: Date.now() }))
                setOpen(false)
                formik.resetForm()
            }
        }
    })
    const handleChangeEdit = (e) => {
        setOpenEdit(true)
        formik.setFieldValue("name", e.name)
        formik.setFieldValue("email", e.email)
        setIdx(e.id)
    }
    return (
        <div className='w-[90%] m-auto'>
            <button onClick={() => setOpen(true)} className='bg-blue-300 py-2 px-5 rounded-md'>add</button>
            {open && (
                <form action="" className='flex gap-3 items-center' onSubmit={formik.handleSubmit}>
                    <div>
                        <input className='border-2 p-2 rounded-2xl' placeholder='name . . .' type="text" name='name' value={formik.values.name} onChange={formik.handleChange} />
                        {formik.errors.name && formik.touched.name ? (
                            <div>{formik.errors.name}</div>
                        ) : null}
                    </div>
                    <div>
                        <input type="text" name='email' className='border-2 p-2 rounded-2xl' placeholder='email . . .' value={formik.values.email} onChange={formik.handleChange} />
                        {formik.errors.email && formik.touched.email ? (
                            <div>{formik.errors.email}</div>
                        ) : null}
                    </div>
                    <button className='border-2 p-2 rounded-2xl' type='submit'>submit</button>
                </form>
            )}
            {openEdit && (
                <form action="" className='flex gap-3 items-center' onSubmit={formik.handleSubmit}>
                    <div>
                        <input className='border-2 p-2 rounded-2xl' placeholder='name . . .' type="text" name='name' value={formik.values.name} onChange={formik.handleChange} />
                        {formik.errors.name && formik.touched.name ? (
                            <div>{formik.errors.name}</div>
                        ) : null}
                    </div>
                    <div>
                        <input type="text" name='email' className='border-2 p-2 rounded-2xl' placeholder='email . . .' value={formik.values.email} onChange={formik.handleChange} />
                        {formik.errors.email && formik.touched.email ? (
                            <div>{formik.errors.email}</div>
                        ) : null}
                    </div>
                    <button className='border-2 p-2 rounded-2xl' type='submit'>submit</button>
                </form>
            )}
            <table className='w-[100%] m-auto border-2 my-3 border-gray-100 shadow-2xl'>
                <thead className='bg-gray-300'>
                    <tr>
                        <th className='text-start p-2'><p className='p-2'>Name</p></th>
                        <th className='text-start'>Email</th>
                        <th className='text-center'>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((e) => {
                            return (
                                <tr key={e.id} className='hover:bg-gray-200 p-2'>
                                    <th><p className='text-start p-2'>{e.name}</p></th>
                                    <th><p className='text-start'>{e.email}</p></th>
                                    <th className='flex justify-center gap-2 p-2'>
                                        <button onClick={() => dispatch(deleteUser(e.id))} className='p-2 bg-red-200 rounded-md'>🗑️</button>
                                        {/* <input type="checkbox" checked={e.completed} onChange={() => dispatch(change(e))} /> */}
                                        <button onClick={() => handleChangeEdit(e)} className='p-2 bg-green-200 rounded-md'>✏️</button>
                                    </th>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}

export default Redux