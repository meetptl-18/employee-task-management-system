import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteEmployee } from "../features/employees/employeeSlice";
import { Link } from "react-router-dom";

function Employees() {
  const employees = useSelector((state) => state.employee.employees);
  const dispatch = useDispatch();

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const isAdmin =
    currentUser?.name === "admin" && currentUser?.password === "admin";

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Employee List</h1>

      {employees.length === 0 ? (
        <h2 className="text-center text-xl">No Employee Found</h2>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.map((emp) => (
            <div
              key={emp.id}
              className="bg-white shadow-lg rounded-xl p-5 hover:shadow-2xl transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-2">{emp.name}</h3>

              <p className="text-gray-600 mb-2">
                <strong>Email:</strong> {emp.email}
              </p>

              <p className="text-gray-600 mb-4">
                <strong>Department:</strong> {emp.dept}
              </p>

              <div className="flex gap-3">
                <Link
                  to={`/employee/${emp.id}`}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  View Details
                </Link>

                {isAdmin && (
                  <button
                    onClick={() => dispatch(deleteEmployee(emp.id))}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Employees;
