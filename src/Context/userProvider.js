import { useEffect, useState } from "react";
import userContext from "./userContext";
import { getLoginUserDetails, isLoggedIn } from "../Auth/Index";

const UserProvider = ({ children }) => {

  const [user, setUser] = useState({
    data: null,
    login: false,
    role: null
  });

  useEffect(() => {
    const userData = getLoginUserDetails();

    setUser({
      data: userData,
      login: isLoggedIn(),
      role: userData?.role || null
    });
  }, []);

  return (
    <userContext.Provider value={{ user, setUser }}>
      {children}
    </userContext.Provider>
  );
};

export default UserProvider;