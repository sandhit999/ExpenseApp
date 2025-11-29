import { useEffect, useState } from "react";
import CategoryAdd from "./CategoryAdd";
import CategoryList from "./CategoryList";
import CategoryContext from "../../context/CategoryContext";
import axios from "../../config/axios";

export default function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const response = await axios.get("/api/categories", {
          headers: { Authorization: localStorage.getItem("token") },
        });
        // console.log("Fetched data:", response.data);
        setCategories(response.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchCategory();
  }, []);

  const handleSubmitt = async (formData, resetForm) => {
    try {
      const response = await axios.post(`/api/categories`, formData, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      console.log("Added:", response.data);
      setCategories([...categories, response.data]);
      resetForm();
    } catch (err) {
      console.log(err.message);
    }
  };

  const handleUpdate = async (id) => {
    const updateName = window.prompt("Enter New Name");
    if (updateName && updateName.trim() !== "") {
      try {
        const response = await axios.put(
          `/api/categories/${id}`,
          { name: updateName },
          { headers: { Authorization: localStorage.getItem("token") } }
        );
        console.log("Updated:", response.data);
        const updated = categories.map((ele) =>
          ele._id === id ? response.data : ele
        );
        setCategories(updated);
      } catch (err) {
        console.log(err.message);
      }
    } else {
      window.alert("No changes made.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/categories/${id}`, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      const filtered = categories.filter((ele) => ele._id !== id);
      setCategories(filtered);
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <h2 className="text-2xl font-semibold text-gray-800 text-center mb-8">
        Manage Categories
      </h2>

      <CategoryContext.Provider
        value={{ categories, handleSubmitt, handleDelete, handleUpdate }}
      >
        <div className="flex flex-col md:flex-row justify-center gap-8 w-full max-w-6xl mx-auto px-4">
          {/* Left: Add Category */}
          <div className="flex-1">
            <CategoryAdd />
          </div>

          {/* Right: Category List */}
          <div className="flex-[2]">
            <CategoryList />
          </div>
        </div>
      </CategoryContext.Provider>
    </div>
  );
}
