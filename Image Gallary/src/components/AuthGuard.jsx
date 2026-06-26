import { Navigate, useLocation } from "react-router-dom";

function AuthGuard({ children }) {


  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const location = useLocation();

 
  if (!isLoggedIn) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }


  return children;
}

export default AuthGuard;