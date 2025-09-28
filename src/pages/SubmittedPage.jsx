import React from "react";
import { Link } from "react-router-dom";

const SubmittedPage = () => {
  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="w-full max-w-2xl p-4 bg-white shadow-2xl dark:bg-gray-900 sm:p-10 sm:rounded-3xl">
          <div className="text-center">
            <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full dark:bg-green-700">
              <svg
                className="h-12 w-12 text-green-600 dark:text-green-100"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                aria-hidden="true"
                data-slot="icon"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                ></path>
              </svg>
            </div>
            <h1 className="text-4xl font-extrabold text-green-700 dark:text-green-400">
               Successful!
            </h1>
            <p className="mt-4 text-lg text-gray-800 dark:text-gray-300">
              Thank you for your attemption. 12 hours waiting.
            </p>
            <p className="mt-6 text-xl text-pink-600 dark:text-pink-400">
              Your tool{" "}
              <span className="font-bold text-pink-700 dark:text-pink-400">
                http://example.org/
              </span>{" "}
              will be listed shortly.
            </p>
            <p className="mt-4 text-sm text-gray-700 dark:text-gray-400">
              If you have any questions or need further assistance, feel free to
              contact us at:
              <a
                href="mailto:admin@eliteai.tools"
                className="font-medium text-pink-600 dark:text-pink-400 underline"
              >
                admin@eliteai.tools
              </a>
            </p>
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/video-link"
              className="inline-block px-6 py-2 text-lg font-medium text-white transition-transform rounded-full shadow-lg bg-gradient-to-r from-pink-600 to-pink-700 hover:scale-105 hover:from-pink-700 hover:to-pink-700 dark:from-pink-700 dark:to-pink-700 dark:hover:from-pink-700 dark:hover:to-pink-700"
            >
              Back to videos
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default SubmittedPage;
