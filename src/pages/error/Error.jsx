import React from 'react';
import { AlertCircle, Home } from 'lucide-react';
import { useNavigate } from 'react-router';

const Error = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-12">
            {/* Added 'relative' to keep the badge in place */}
            <div className="text-center relative">
                
                {/* Icon and Animation */}
                <div className="flex justify-center mb-6">
                    <div className="p-4 bg-red-100 rounded-full animate-bounce">
                        <AlertCircle size={64} className="text-red-600" />
                    </div>
                </div>

                {/* Main Text */}
                <h1 className="text-9xl font-extrabold text-gray-800 tracking-widest">
                    404
                </h1>
                
                {/* Badge - Positioned relative to the 404 text */}
                <div className="bg-red-500 text-white px-2 text-sm rounded rotate-12 absolute top-1/2 left-1/2 transform translate-x-14 -translate-y-12 hidden md:block">
                    Page Not Found
                </div>

                <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
                    Oops! Page not found
                </h2>
                
                <p className="mt-4 text-lg text-gray-600 max-w-lg mx-auto">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>

                {/* Action Buttons */}
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition duration-300 w-full sm:w-auto justify-center"
                    >
                        <Home size={20} />
                        Back to Homepage
                    </button>
                    
                    <button
                        onClick={() => navigate(-1)}
                        className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition duration-300 w-full sm:w-auto"
                    >
                        Go Back
                    </button>
                </div>
            </div>

            {/* Footer decoration */}
            <div className="mt-16 text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} Your Project Name. All rights reserved.
            </div>
        </div>
    );
};

export default Error;