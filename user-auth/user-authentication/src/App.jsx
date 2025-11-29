import { useContext, useEffect } from "react";
import { Link, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Account from "./pages/Account";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UsersList from "./pages/UsersList";
import Categories from "./pages/categories/Categories";
import UserContext from "./context/UserContext";
import CategoriesContainer from "./pages/CategoriesContainer";
import { reseteCategory } from "./slices/category-slice";
import { resetExpense } from "./slices/expense-slice";

import {useDispatch} from "react-redux"
import { fetchUserCategories } from "./slices/category-slice";
import { fetchUserExpenses } from "./slices/expense-slice";

export default function App() {
  const dispatch =  useDispatch()
  const { isLoggedIn, handleLogout, user } = useContext(UserContext);

  useEffect(() => {
    if(localStorage.getItem("token")){
      dispatch(fetchUserCategories());
      dispatch(fetchUserExpenses());
    }
  },[dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* App Title */}
          <Link to="/" className="text-xl font-semibold text-indigo-600">
            Expensify
          </Link>

          {/* Navigation Links */}
          <ul className="flex items-center space-x-4 text-sm font-medium">
            <li>
              <Link
                to="/"
                className="hover:text-indigo-600 transition-colors duration-150"
              >
                Home
              </Link>
            </li>

            {isLoggedIn  && localStorage.getItem("token") ? (
              <>
                <li>
                  <Link
                    to="/account"
                    className="hover:text-indigo-600 transition-colors duration-150"
                  >
                    Account
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard"
                    className="hover:text-indigo-600 transition-colors duration-150"
                  >
                    Dashboard
                  </Link>
                </li>
                {(user?.role === "admin" || user?.role === "moderator") && (
                  <li>
                    <Link
                      to="/users-list"
                      className="hover:text-indigo-600 transition-colors duration-150"
                    >
                      List-Users
                    </Link>
                  </li>
                )}
                <li>
                  <button
                    onClick={() => {
                      handleLogout()
                      dispatch(reseteCategory())
                      dispatch(resetExpense())
                    }}
                    className="text-red-500 hover:text-red-600 transition-colors duration-150"

                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    to="/register"
                    className="hover:text-indigo-600 transition-colors duration-150"
                  >
                    Register
                  </Link>
                </li>
                <li>
                  <Link
                    to="/login"
                    className="hover:text-indigo-600 transition-colors duration-150"
                  >
                    Login
                  </Link>
                </li>
              </>
            )}
            <li>
              <Link
                to="/category"
                className="hover:text-indigo-600 transition-colors duration-150"
              >
                Categories
              </Link>
            </li>
            <li>
              <Link
                to="/categories-container"
                className="hover:text-indigo-600 transition-colors duration-150"
              >
                Categories-Container
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Page Content */}
      <main className="flex-grow max-w-6xl mx-auto w-full px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/account" element={<Account />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/users-list" element={<UsersList />} />
          <Route path="/categories-container" element={<CategoriesContainer />} />
          <Route path="/category" element={<Categories />} />
        </Routes>
      </main>
    </div>
  );
}
