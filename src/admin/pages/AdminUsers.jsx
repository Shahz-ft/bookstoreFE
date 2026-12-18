
import React, { useEffect, useState } from 'react'
import { getAllUsers } from '../../services/AllApis'
import { toast } from 'react-toastify'
import AdminSidebar from '../components/AdminSidebar'

const AdminUsers = () => {

  const [userData, setUserData] = useState([])

  useEffect(() => {
    getUserData()
  }, [])

  const getUserData = async () => {
    try {
      const apiResponse = await getAllUsers()

      if (apiResponse.status === 200) {
        setUserData(apiResponse.data)
      } else {
        toast.error('Unable to fetch users')
      }

    } catch (error) {
      console.log(error)
      toast.error('Something went wrong while fetching users')
    }
  }

 const handleDelete = async (id) => {
    

    try {
      await deleteUser(id);

      setUsers((prevUsers) =>
        prevUsers.filter((user) => user._id !== id)
      );

      toast.success("User deleted successfully");

    } catch (error) {
      console.log(error);
      toast.error("Failed to delete user");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">

      <AdminSidebar />

      <main className="ml-64 min-h-screen p-6 md:p-9">

        {/* Heading */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-200 pb-6">

          <div>
            <p className="text-xs uppercase tracking-[3px] text-yellow-600 font-bold mb-2">
              BookStore / Admin
            </p>

            <h1 className="text-3xl font-extrabold text-gray-900">
              All Users<span className="text-yellow-500">.</span>
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Manage registered users of your bookstore.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl px-5 py-3 shadow-sm">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
              Total Users
            </p>

            <p className="text-2xl font-extrabold text-gray-900">
              {userData.length}
            </p>
          </div>

        </div>

        {/* Users Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {userData.map((eachUser) => (

            <div
              key={eachUser._id}
              className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
            >

              {/* Profile Picture */}
              <div className="flex justify-center mb-4">

                <img
                  src={eachUser.profilePic || 'https://ui-avatars.com/api/?name=User&background=FDE68A&color=171717&size=150'}
                  alt={eachUser.userName}
                  className="w-24 h-24 rounded-full object-cover border-4 border-yellow-100 shadow-sm"
                />

              </div>

              {/* User Details */}
              <h3 className="text-lg font-bold text-gray-900">
                {eachUser.userName}
              </h3>

              <p className="text-sm text-gray-500 break-all mt-1">
                {eachUser.email}
              </p>

              {/* User Type */}
              <span className="inline-block mt-3 px-4 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-bold capitalize">
                {eachUser.userType}
              </span>

              {/* Delete Button */}
              <button
                onClick={() => handleDelete(eachUser._id)}
                className="w-full mt-5 bg-[#171717] text-white py-2.5 rounded-xl text-sm font-bold hover:bg-red-600 transition-all duration-300"
              >
                🗑 Delete User
              </button>

            </div>

          ))}

        </div>

        {/* Empty State */}
        {userData.length === 0 && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">👥</p>

            <h3 className="text-xl font-bold text-gray-800">
              No Users Found
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              No registered users are available.
            </p>
          </div>
        )}

      </main>
    </div>
  )
}

export default AdminUsers
