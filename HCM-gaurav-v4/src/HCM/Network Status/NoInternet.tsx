import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const NoInternet: React.FC = () => {
  const navigate = useNavigate();
  const handleReload = () => {
    navigate("/");
  };
  const checkInternetConnection = async () => {
    try {
      const response = await fetch("https://www.google.com", {
        method: "HEAD",
        mode: "no-cors",
      });
      if (response) {
        navigate("/");
        window.location.reload();
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    checkInternetConnection();

    const intervalId = setInterval(checkInternetConnection, 5000);

    return () => clearInterval(intervalId);
  }, [navigate]);
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-100">
      <div className="text-center p-24  bg-white rounded-lg shadow-lg max-w-sm my-5">
        <div className="mb-6">
          <svg
            className="mx-auto h-24 w-24 primarytext"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 12h20" />
            <path d="M6 8h12" />
            <path d="M10 4h4" />
            <path d="M12 16v6" />
            <circle cx="12" cy="20" r="2" />
          </svg>
        </div>
        <h1 className="text-2xl font-semibold text-gray-800 mb-4">
          No Internet Connection
        </h1>
        <p className="text-gray-600 mb-6">
          It looks like you're offline. Check your connection and try again.
        </p>
        <button
          onClick={handleReload}
          className="px-8 py-2 primary text-white rounded-full font-medium shadow-md transition duration-300"
        >
          Retry
        </button>
      </div>
    </div>
  );
};

export default NoInternet;
