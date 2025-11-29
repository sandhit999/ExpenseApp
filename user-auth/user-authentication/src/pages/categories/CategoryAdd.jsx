import { useContext } from "react";
import { useFormik } from "formik";
import CategoryContext from "../../context/CategoryContext";

export default function CategoryAdd() {
  const { handleSubmitt } = useContext(CategoryContext);

  const formik = useFormik({
    initialValues: { name: "" },
    onSubmit: (values, { resetForm }) => {
      handleSubmitt(values, resetForm);
    },
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 w-full max-w-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
          Add Category
        </h3>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Enter category name"
            value={formik.values.name}
            onChange={formik.handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm 
                       focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
          />

          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white text-sm 
                       font-medium py-2 rounded-lg transition-colors"
          >
            Add
          </button>
        </form>
      </div>
    </div>
  );
}
