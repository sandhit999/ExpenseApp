import { useContext } from "react";
import CategoryContext from "../../context/CategoryContext";

export default function CategoryList() {
  const { categories, handleDelete, handleUpdate } = useContext(CategoryContext);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
          Category List
        </h3>

        {categories.length === 0 ? (
          <p className="text-center text-gray-500 text-sm">No categories added yet.</p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="text-left border-b border-gray-200">
                <th className="py-2 px-3 text-gray-600 font-medium">Name</th>
                <th className="py-2 px-3 text-gray-600 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((ele) => (
                <tr
                  key={ele._id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-2 px-3 text-gray-700">{ele.name}</td>
                  <td className="py-2 px-3 text-right space-x-2">
                    <button
                      onClick={() => handleDelete(ele._id)}
                      className="text-red-500 hover:text-red-600 text-sm font-medium"
                    >
                      Remove
                    </button>
                    <button
                      onClick={() => handleUpdate(ele._id)}
                      className="text-indigo-500 hover:text-indigo-600 text-sm font-medium"
                    >
                      Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
