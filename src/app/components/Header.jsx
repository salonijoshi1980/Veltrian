import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth, useUser } from "@/utils/clerkAuth";
import { SignOutButton } from "@clerk/clerk-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const { isLoaded, user } = useUser();

  return (
    <header className="relative w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent pt-0.5">
              Privanode
            </span>
          </div>

          {/* Desktop navigation */}
          {isAuthenticated && isLoaded ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-slate-800">
                Hello, {user?.firstName || user?.email || "User"}!
              </span>
              <SignOutButton>
                <button
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                  onClick={() => setIsOpen(false)}
                >
                  Logout
                </button>
              </SignOutButton>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Link to="/app">
                <button
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                  onClick={() => setIsOpen(false)}
                >
                  Start exploring
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile hamburger (mobile only) */}
      <button
        className="md:hidden absolute right-4 top-4 text-gray-700"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle Menu"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile navigation */}
      {isOpen && (
        <div className="md:hidden w-full bg-white shadow-md mt-4">
          <nav
            className="flex flex-col items-center gap-4 px-6 py-4"
            aria-label="Mobile navigation"
          >
            {isAuthenticated && isLoaded ? (
              <>
                <span className="text-gray-700">
                  Hello, {user?.firstName || user?.email || "User"}!
                </span>
                <SignOutButton>
                  <button
                    className="text-red-600 hover:text-red-700"
                    onClick={() => setIsOpen(false)}
                  >
                    Logout
                  </button>
                </SignOutButton>
                <Link
                  to="/app"
                  className="text-gray-700 hover:text-black"
                  onClick={() => setIsOpen(false)}
                >
                  Dashboard
                </Link>
              </>
            ) : (
              <Link
                to="/app"
                className="px-4 py-2 rounded-md bg-black text-white hover:bg-gray-800"
                onClick={() => setIsOpen(false)}
              >
                Start exploring
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
