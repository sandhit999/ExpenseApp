import { useContext } from "react";
import UserContext from "../context/UserContext";

export default function Account() {
  const { user } = useContext(UserContext);

  if (!user) {
    return <p className="text-center text-gray-500 mt-10">Loading...</p>;
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-md text-center">
        <h1 className="text-2xl font-semibold text-gray-800 mb-4">
          Account Details
        </h1>
        <div className="space-y-2 text-gray-700">
          <p>
            <span className="font-medium text-gray-600">Username:</span>{" "}
            {user.username}
          </p>
          <p>
            <span className="font-medium text-gray-600">Email:</span>{" "}
            {user.email}
          </p>
          <p>
            <span className="font-medium text-gray-600">Role:</span>{" "}
            <span className="capitalize">{user.role}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
