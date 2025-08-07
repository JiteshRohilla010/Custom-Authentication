import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Dashboard-Prodesk';
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token'); // or clear entire storage if needed
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-50 flex items-center justify-center px-4">
      <div className="relative bg-white shadow-2xl rounded-3xl p-10 max-w-2xl w-full text-center">

        {/* Logout Button (Top Right) */}
        <button
          onClick={handleLogout}
          className="absolute top-4 right-4 text-sm bg-red-100 text-red-600 px-4 py-1 rounded-full hover:bg-red-200 transition"
        >
          Logout
        </button>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-700 mb-4">
          Welcome to Your Dashboard 🎉
        </h1>
        <p className="text-gray-600 text-lg sm:text-xl mt-2">
          You're now logged in. Let’s build something amazing!
        </p>

        <div className="mt-8">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 shadow-md">
            Explore Features
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
