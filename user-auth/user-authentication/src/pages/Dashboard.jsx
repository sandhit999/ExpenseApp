import { useContext, useEffect } from "react";
import UserContext from "../context/UserContext";
import { fetchUserCategories } from "../slices/category-slice";
import { fetchUserExpenses } from "../slices/expense-slice";
import { useDispatch, useSelector } from "react-redux";

export default function Dashboard() {

  const {data: categoryData} = useSelector((state) => {
    return state.category;
  })

  const {data: expenseData} = useSelector((state) => {
    return state.expense;
  })

  const { user } = useContext(UserContext);

  
    
  if (!user) {
    return <p className="text-center text-gray-500 mt-10">Loading...</p>;
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-md rounded-xl p-8 text-center w-full max-w-md">
        <h1 className="text-2xl font-semibold text-gray-800 mb-3">
          Dashboard
        </h1>
        <p className="text-gray-600 text-lg">
          Hello, <span className="font-medium text-indigo-600">{user.username}</span> 
        </p>
      </div>
        <p>Total Category - {categoryData.length}</p> <br />
        <p>Total Expense - {expenseData.length}</p>
    </div>
  );
}
