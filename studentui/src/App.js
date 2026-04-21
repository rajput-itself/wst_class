import "./App.css";
import LoginPage from "./Login";
import StudentDashboard from "./StudentDashboard";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./About";

var isLogin = true;
function App() {
  const logout = () => {
    alert("Logout success");
    isLogin = false;
  };

  return (
    <div className="container">
      {isLogin ? <StudentDashboard onLogout={logout} /> : <LoginPage />}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
