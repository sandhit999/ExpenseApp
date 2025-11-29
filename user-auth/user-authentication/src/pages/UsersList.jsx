import { useState, useEffect, useContext } from "react";
import axios from "../config/axios";
import UserContext from "../context/UserContext";

export default function UsersList() {
  const { user } = useContext(UserContext);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(`/users`, {
          headers: { Authorization: localStorage.getItem("token") },
        });
        // console.log("Listing users:", response.data);
        setUsers(response.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchUsers();
  }, []);

  const handleDelete = async (id, email) => {
    const userConfirmation = window.confirm(
      "Are you sure you want to delete this user?"
    );
    if (!userConfirmation) return;

    const emailConfirm = window.prompt(
      "Enter the user's email to  delete"
    );

    if (emailConfirm === email) {
      try {
        const response = await axios.delete(`/users/${id}`, {
          headers: { Authorization: localStorage.getItem("token") },
        });
        console.log("Deleted:", response.data);
        const newArr = users.filter((ele) => ele._id !== id);
        setUsers(newArr);
      } catch (err) {
        console.log(err);
        alert("Error deleting user");
      }
    } else {
      alert("Email does not match. Deletion cancelled.");
    }
  };

  if (!user) {
    return <p className="text-center text-gray-500 mt-10">Loading...</p>;
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-4xl">
        <h4 className="text-lg font-semibold text-gray-800 mb-4 text-center">
          Total Users - {users.length}
        </h4>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-sm text-gray-700">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border">Username</th>
                <th className="px-4 py-2 border">Email</th>
                <th className="px-4 py-2 border">Role</th>
                {user.role === "admin" && <th className="px-4 py-2 border">Action</th>}
              </tr>
            </thead>
            <tbody>
              {users.map((ele) => (
                <tr key={ele._id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border">{ele.username}</td>
                  <td className="px-4 py-2 border">{ele.email}</td>
                  <td className="px-4 py-2 border">{ele.role}</td>
                  <td className="px-4 py-2 border text-center">
                    {user.role === "admin" && user._id !== ele._id && (
                      <button
                        onClick={() => handleDelete(ele._id, ele.email)}
                        className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                      >
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
