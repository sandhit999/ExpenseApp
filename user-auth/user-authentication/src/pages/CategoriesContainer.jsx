/* eslint-disable react-hooks/exhaustive-deps */
import { useSelector } from "react-redux" 
import CategoryForm from "./CategoryForm";

import { removeCategory, assignEditId, resetEditId } from "../slices/category-slice";
import { useDispatch } from "react-redux";
import { useEffect } from "react";

export default function CategoriesContainer() {
    const dispatch = useDispatch()
    const {data, editId} = useSelector((state) => {
        return state.category;
    })

    const handleRemove = (id) => {
        const confirm = window.confirm("Are you sure")
        if(confirm){
            dispatch(removeCategory(id))
        }
    }

    useEffect(() => {
        return () => {
            console.log("component unmounted");
            // dispatch(assignEditId(null))
            dispatch(resetEditId())
        }
    },[])

    const handleCancel = () => {
        dispatch(resetEditId())
    }
    

    return(
        <div>
            <h1>Total Category {data.length}</h1>
            <p>{data.name}</p>
            <ul>
                {data.map((ele) => {
                    return <li key={ele._id}>{ele.name} -  
                    <button onClick={() => handleRemove(ele._id)}>Remove</button> -  
                    <button onClick={() => {dispatch(assignEditId(ele._id))}}>Edit</button>
                    {ele._id === editId && <button onClick={handleCancel}>Cancel</button>}
                    </li>
                    
                })}
            </ul>
            <CategoryForm/>
        </div>
    )
}