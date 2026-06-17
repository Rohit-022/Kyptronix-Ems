import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import EmployeeList from "./pages/EmployeeList";
import Addemployee from "./pages/Addemployee";
import Editemployee from "./pages/Editemployee";
import "./App.css";

const baseBtn = { padding: "8px 16px", cursor: "pointer", borderRadius: 6, fontWeight: 500, fontSize: 14, transition: "all 0.2s ease" };
const activeBtn = { ...baseBtn, border: "none", background: "#4f46e5", color: "#fff" };
const inactiveBtn = { ...baseBtn, border: "1px solid #ccc", background: "hsl(240, 5%, 83%)", color: "#141313" };

function NavHeader() {
  const { pathname } = useLocation();
  return (
    <header style={{ padding: 16, borderBottom: "1px solid #ddd", display: "flex", gap: 12, alignItems: "center" }}>
      <Link to="/" style={{ textDecoration: "none" }}>
        <button type="button" style={pathname === "/" ? activeBtn : inactiveBtn}>
          Employee List
        </button>
      </Link>
      <Link to="/add" style={{ textDecoration: "none" }}>
        <button type="button" style={pathname === "/add" ? activeBtn : inactiveBtn}>
          Add Employee
        </button>
      </Link>
    </header>
  );
}

function App() {
  return (
    <BrowserRouter>
      <NavHeader />
      <main style={{ padding: 16 }}>
        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/add" element={<Addemployee />} />
          <Route path="/edit/:id" element={<Editemployee />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
