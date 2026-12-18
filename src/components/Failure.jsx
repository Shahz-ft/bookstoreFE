
import React from 'react'
import { Link } from 'react-router-dom'

const Failure = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50 px-4">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-md w-full">

        <div className="text-6xl mb-5">😕</div>

        <h1 className="text-3xl font-bold text-red-600 mb-3">
          Payment Failed!
        </h1>

        <p className="text-gray-600 mb-7">
          Unfortunately, your payment could not be completed.
          Please try again.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link
            to="/"
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold transition"
          >
            Back to Home
          </Link>

          <Link
            to="/all-books"
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Try Again
          </Link>
        </div>

      </div>
    </div>
  )
}

export default Failure
