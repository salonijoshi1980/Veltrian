import { Link } from "react-router-dom";
import { useAuth, useUser } from "@/utils/clerkAuth";
import { SignOutButton } from "@clerk/clerk-react";

export default function Header() {
  const { isAuthenticated } = useAuth();
  const { isLoaded, user } = useUser();

  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex items-center">
              {/* <img
                src="/Dragon logo1.png"
                alt="Veltrian Logo"
                className="w-11 h-9 object-contain -mr-3"
              /> */}
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent pt-0.5">
                Privanode
              </span>
            </div>
          </div>

          {isAuthenticated && isLoaded ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-slate-800">
                Hello, {user?.firstName || user?.email || "User"}!
              </span>
              <SignOutButton>
                <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500">
                  Logout
                </button>
              </SignOutButton>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Link to="/app">
                <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500">
                  Start exploring
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
      {/* Mobile menu toggle + responsive behavior */}
{(() => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger button (mobile only) */}
      <button
        className="md:hidden absolute right-4 top-4 text-gray-700"
        onClick={() => setIsOpen(!isOpen)}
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
          <nav className="flex flex-col space-y-4 px-6 py-4">
            <a href="#home" className="text-gray-700">Home</a>
            <a href="#about" className="text-gray-700">About</a>
            <a href="#services" className="text-gray-700">Services</a>
            <a href="#contact" className="text-gray-700">Contact</a>
          </nav>
        </div>
      )}
    </>
  );
})()}

    </header>
  );
}
