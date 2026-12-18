


import React from 'react'
import { Link } from 'react-router-dom'

const Success = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-md w-full">

        <div className="text-6xl mb-5">🎉</div>
         <img src="https://lottiefiles.com/free-animation/my-first-animation-cDGx6DwrGC" alt="" />
        <h1 className="text-3xl font-bold text-green-600 mb-3">
          Payment Successful!
        </h1>

        <p className="text-gray-600 mb-7">
          Your payment has been completed successfully.
          Happy reading!
        </p>

        <Link
          to="/"
          className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
          Back to Home
        </Link>

      </div>
    </div>
  )
}

export default Success
