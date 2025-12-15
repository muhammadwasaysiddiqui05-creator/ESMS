// // import React, { useEffect, useState } from 'react';
// // import API from '../services/api';
// // import Table from '../components/Table';

// // const Users = () => {
// //   const [users, setUsers] = useState([]);

// //   const fetchUsers = async () => {
// //     try {
// //       const res = await API.get("/auth/get");
  
// //       // Safe extract from 'product' in response
// //       const list = Array.isArray(res.data.product)
// //         ? res.data.product
// //         : [];
  
// //       const formatted = list.map(u => ({
// //         Name: u.name,
// //         Email: u.email,
// //         Role: u.role,
// //       }));
  
// //       setUsers(formatted);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };
  

// //   useEffect(() => {
// //     fetchUsers();
// //   }, []);

// //   return (
// //     <div className="p-6 bg-purple-50 min-h-screen">
// //       <h2 className="text-2xl font-bold text-purple-700 mb-4">Users</h2>
// //       <Table columns={["Name", "Email", "Role"]} data={users} />
// //     </div>
// //   );
// // };

// // export default Users;


// // import React, { useEffect, useState } from "react";
// // import API from "../services/api";
// // import Table from "../components/Table";

// // const Users = () => {
// //   const [users, setUsers] = useState([]);

// //   const fetchUsers = async () => {
// //     try {
// //       const res = await API.get("/auth/get");

// //       const list = Array.isArray(res.data.product) ? res.data.product : [];

// //       const formatted = list.map((u) => ({
// //         Name: u.name,
// //         Email: u.email,
// //         Role: u.role,
// //       }));

// //       setUsers(formatted);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchUsers();
// //   }, []);

// //   return (
// //     <div className="ml-64 p-8 min-h-screen bg-[#F6F6FF]"> 
// //       {/* ml-64 ensures your content NEVER hides behind sidebar */}

// //       <div className="bg-white p-6 rounded-2xl shadow-md border border-purple-100">
// //         <h2 className="text-3xl font-semibold text-purple-700 mb-6">
// //           Users Management
// //         </h2>

// //         <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
// //           <Table columns={["Name", "Email", "Role"]} data={users} />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Users;

// import React, { useEffect, useState } from "react";
// import API from "../services/api";
// import Table from "../components/Table";

// const Users = () => {
//   const [users, setUsers] = useState([]);

//   const fetchUsers = async () => {
//     try {
//       const res = await API.get("/auth/get");

//       const list = Array.isArray(res.data.product) ? res.data.product : [];

//       const formatted = list.map((u) => ({
//         Name: u.name,
//         Email: u.email,
//         Role: u.role,
//       }));

//       setUsers(formatted);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   return (
//     <div className="ml-64 p-8 min-h-screen bg-[#E3F2FD]"> 
//       {/* ml-64 ensures content never hides behind sidebar */}
      
//       <div className="bg-white p-6 rounded-2xl shadow-md border border-blue-100">
//         <h2 className="text-3xl font-semibold text-blue-700 mb-6">
//           Users Management
//         </h2>

//         <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-200">
//           <Table columns={["Name", "Email", "Role"]} data={users} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Users;


// import React, { useEffect, useState } from "react";
// import API from "../services/api";

// const Users = () => {
//   const [users, setUsers] = useState([]);
//   const [message, setMessage] = useState("");

//   const fetchUsers = async () => {
//     try {
//       const res = await API.get("/auth/get");
//       const list = Array.isArray(res.data.product) ? res.data.product : [];

//       const formatted = list.map((u) => ({
//         Name: u.name,
//         Email: u.email,
//         Role: u.role,
//       }));

//       setUsers(formatted);
//     } catch (err) {
//       console.error(err);
//       setMessage("Error fetching users");
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   return (
//     <div className="ml-64 p-8 min-h-screen bg-[#F6F6FF] flex justify-center">
//       <div className="max-w-5xl w-full bg-white p-8 rounded-2xl shadow-md border border-blue-100">
//         <h2 className="text-3xl font-semibold text-blue-700 mb-6 text-center">
//           Users Management
//         </h2>

//         {message && (
//           <div className="text-center mb-4 text-green-600 font-semibold">
//             {message}
//           </div>
//         )}

//         <div className="overflow-x-auto rounded-xl shadow-sm border border-blue-200">
//           <table className="min-w-full table-auto border-collapse">
//             <thead>
//               <tr className="bg-white">
//                 {["Name", "Email", "Role"].map((col) => (
//                   <th
//                     key={col}
//                     className="px-6 py-3 text-left font-semibold text-blue-700 border-b border-blue-200"
//                   >
//                     {col}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {users.length > 0 ? (
//                 users.map((user, idx) => (
//                   <tr
//                     key={idx}
//                     className="bg-white transition-shadow hover:shadow-md rounded-lg"
//                   >
//                     <td className="px-6 py-3 text-blue-600 border-b border-blue-200">
//                       {user.Name}
//                     </td>
//                     <td className="px-6 py-3 text-blue-600 border-b border-blue-200">
//                       {user.Email}
//                     </td>
//                     <td className="px-6 py-3 text-blue-600 border-b border-blue-200">
//                       {user.Role}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={3}
//                     className="text-center px-6 py-4 text-gray-500"
//                   >
//                     No users found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Users;










import React, { useEffect, useState } from "react";
import API from "../services/api";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch users from backend
  const fetchUsers = async () => {
    try {
      const res = await API.get("/auth/get"); // backend route
      const list = Array.isArray(res.data.users) ? res.data.users : [];

      const formatted = list.map((u) => ({
        _id: u._id, // needed for delete
        Name: u.name,
        Email: u.email,
        Role: u.role,
      }));

      setUsers(formatted);
    } catch (err) {
      console.error(err);
      setMessage("Error fetching users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Delete user
  const handleDeleteUser = async (id) => {
  if (!window.confirm("Are you sure you want to delete this user?")) return;

  try {
    const res = await API.delete(`/auth/delete/${id}`);
    if (res.data.message === "User deleted successfully") {
      setMessage("User deleted successfully");
      fetchUsers(); // refresh list from backend
    } else {
      setMessage("Failed to delete user");
    }
  } catch (err) {
    console.error(err);
    setMessage("Error deleting user");
  }
};


  return (
    <div className="ml-64 p-8 min-h-screen bg-[#F6F6FF] flex justify-center">
      <div className="max-w-5xl w-full bg-white p-8 rounded-2xl shadow-md border border-blue-100">
        <h2 className="text-3xl font-semibold text-blue-700 mb-6 text-center">
          Users Management
        </h2>

        {message && (
          <div className="text-center mb-4 text-green-600 font-semibold">{message}</div>
        )}

        <div className="overflow-x-auto rounded-xl shadow-sm border border-blue-200">
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="bg-white">
                {["Name", "Email", "Role", "Action"].map((col) => (
                  <th
                    key={col}
                    className="px-6 py-3 text-left font-semibold text-blue-700 border-b border-blue-200"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user, idx) => (
                  <tr
                    key={idx}
                    className="bg-white transition-shadow hover:shadow-md rounded-lg"
                  >
                    <td className="px-6 py-3 text-blue-600 border-b border-blue-200">
                      {user.Name}
                    </td>
                    <td className="px-6 py-3 text-blue-600 border-b border-blue-200">
                      {user.Email}
                    </td>
                    <td className="px-6 py-3 text-blue-600 border-b border-blue-200">
                      {user.Role}
                    </td>
                    <td className="px-6 py-3 border-b border-blue-200">
                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        className="px-3 py-1 bg-red-600 text-white rounded-md text-sm hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center px-6 py-4 text-gray-500">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
