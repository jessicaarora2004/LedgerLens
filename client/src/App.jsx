import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Customers from "./pages/Customers.jsx";
import Upload from "./pages/Upload.jsx";

const Soon = ({ title }) => <h2>{title} (coming soon)</h2>;
const pages = ["Products", "Invoices", "Ledger Upload", "Payments"];
const path = (name) => "/" + name.toLowerCase().replace(" ", "-");

export default function App() {
  return (
    <BrowserRouter>
      <h1>LedgerLens</h1>
      <nav style={{ display: "flex", gap: 16, justifyContent: "center" }}>
        <Link to="/">Dashboard</Link>
        <Link to="/customers">Customers</Link>
        {pages.map((p) => <Link key={p} to={path(p)}>{p}</Link>)}
      </nav>
      <Routes>
        <Route path="/" element={<Soon title="Dashboard" />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/ledger-upload" element={<Upload />} />
        {pages.filter((p) => p !== "Ledger Upload").map((p) => (
          <Route key={p} path={path(p)} element={<Soon title={p} />} />
        ))}
      </Routes>
    </BrowserRouter>
  );
}