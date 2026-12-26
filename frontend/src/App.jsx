import { useState } from "react";
import AuthPage from "./pages/AuthPage.jsx";
import Feed from "./pages/Feed.jsx";

export default function App({ toggleMode }) {
  const [username, setUsername] = useState(localStorage.getItem("username"));

  const login = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.username);
    setUsername(data.username);
  };
  const logout = () => { localStorage.clear(); setUsername(null); };

  return username
    ? <Feed username={username} logout={logout} toggleMode={toggleMode} />
    : <AuthPage login={login} />;
}