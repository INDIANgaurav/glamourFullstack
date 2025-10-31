import React, { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import NoInternet from "./NoInternet";

interface NetworkStatusCheckerProps {
  children: ReactNode;
}

const NetworkStatusChecker: React.FC<NetworkStatusCheckerProps> = ({
  children,
}) => {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const navigate = useNavigate();

  const checkInternetConnection = async () => {
    try {
      const response = await fetch("https://www.google.com", {
        method: "HEAD",
        mode: "no-cors",
      });
      if (response) {
        setIsOnline(true);
      }
    } catch (error) {
      setIsOnline(false);
      navigate("/no-internet");
    }
  };

  useEffect(() => {
    checkInternetConnection();

    const intervalId = setInterval(checkInternetConnection, 5000);

    return () => clearInterval(intervalId);
  }, [navigate]);

  return isOnline ? <>{children}</> : <NoInternet />;
};

export default NetworkStatusChecker;
