/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { createCategory, updateCategory } from "../slices/category-slice"

export default function CategoryForm() {
    const {data, error, editId} = useSelector((state) => {
        return state.category
    })
    const dispatch = useDispatch()

    const [name, setName] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        const categoryData = {
            name: name
        }
        const handleReset = () => {
            setName('')
        }
        if(editId){
            dispatch(updateCategory({editId, categoryData, handleReset}))
        } else {
            dispatch(createCategory({categoryData, handleReset}))
        }
    }

    useEffect(() => {
        if(editId){
            const category = data.find(ele => ele._id == editId)
            // console.log(category);
            setName(category.name)
        }else{
            setName('')
        }
    },[editId])

    return(
        <div>
            {error && <p>{error}</p>}
            <h1>{editId ? "Edit" : "Add"} Category</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Add Category" />
                <input type="submit" />
            </form>
        </div>
    )
}