import { useState } from "react";
import AuthPage from "./pages/AuthPage.jsx";
import Feed from "./pages/Feed.jsx";

export default function App({ toggleMode }) {
  const [username, setUsername] = useState(localStorage.getItem("username"));
  const [authMode, setAuthMode] = useState(null); // null, "login" or "signup"

  const login = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.username);
    setUsername(data.username);
    setAuthMode(null);
  };
  const logout = () => { localStorage.clear(); setUsername(null); };

  return (
    <>
      <Feed username={username} logout={logout} toggleMode={toggleMode} openAuth={setAuthMode} />
      {authMode && <AuthPage startMode={authMode} login={login} onClose={() => setAuthMode(null)} />}
    </>
  );
}