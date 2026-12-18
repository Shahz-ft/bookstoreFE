
import React, { useEffect, useState } from 'react'
import { getAllBooks } from '../../services/AllApis'
import { toast } from 'react-toastify'
import AdminSidebar from '../components/AdminSidebar'

const AdminBooks = () => {

  const [bookData, setBookData] = useState([])

  useEffect(() => {
    getBookData()
  }, [])

  const getBookData = async () => {
    try {
      const apiResponse = await getAllBooks('')

      if (apiResponse.status === 200) {
        setBookData(apiResponse.data)
      } else {
        toast.error('Something went wrong while fetching books')
      }
    } catch (error) {
      console.log(error)
      toast.error('Something went wrong while fetching books')
    }
  }

  const handleDelete = async (id) => {
   
    try {
      await deleteBook(id);

      setBooks((prevBooks) => prevBooks.filter((book) => book._id !== id));

      toast.success("Book deleted successfully");
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete book");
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
              All Books<span className="text-yellow-500">.</span>
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Manage books and monitor their selling status.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl px-5 py-3 shadow-sm">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
              Total Books
            </p>
            <p className="text-2xl font-extrabold text-gray-900">
              {bookData.length}
            </p>
          </div>

        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {bookData.map((eachData) => {

            const isSold = Boolean(eachData.buyerMail)

            return (

              <div
                key={eachData._id}
                className="group bg-white rounded-2xl border border-gray-200 p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >

                {/* Book Image */}
                <div className="relative h-48 flex justify-center items-center bg-gray-50 rounded-xl p-4 overflow-hidden">

                  <img
                    src={eachData.imgURL}
                    alt={eachData.title}
                    className="h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Status Badge */}
                  <span
                    className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold ${
                      isSold
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {isSold ? '● Sold' : '● Available'}
                  </span>

                </div>

                {/* Book Details */}
                <div className="pt-4">

                  <h5 className="text-base font-bold text-gray-900 truncate">
                    {eachData.title}
                  </h5>

                  <p className="text-sm text-gray-500 mt-1">
                    by {eachData.author}
                  </p>

                  <p className="text-xl font-extrabold text-yellow-600 mt-3">
                    ₹{eachData.discountedPrice || eachData.price}
                  </p>

                  {/* Seller Information */}
                  <div className="mt-4 bg-gray-50 border border-gray-100 rounded-xl p-3">

                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">
                      Seller Email
                    </p>

                    <p className="text-xs text-gray-700 break-all">
                      {eachData.sellerMail}
                    </p>

                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDelete(eachData._id, eachData.buyerMail)}
                    disabled={isSold}
                    className={`w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                      isSold
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-[#171717] text-white hover:bg-red-600'
                    }`}
                  >
                    {isSold ? '🔒 Sold - Cannot Delete' : '🗑 Delete Book'}
                  </button>

                </div>

              </div>

            )
          })}

        </div>

        {/* Empty State */}
        {bookData.length === 0 && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">📚</p>
            <h3 className="text-xl font-bold text-gray-800">
              No Books Found
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              There are no books available at the moment.
            </p>
          </div>
        )}

      </main>
    </div>
  )
}

export default AdminBooks
