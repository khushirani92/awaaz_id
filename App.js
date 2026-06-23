import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import CreateIdentity from "./pages/CreateIdentity";
import Dashboard from "./pages/Dashboard";
import PostOpportunity from "./pages/PostOpportunity";
import Matching from "./pages/Matching";
import QRPassport from "./pages/QRPassport";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />
        

        {/* ✅ FIXED: ONE SINGLE IDENTITY ROUTE */}
        <Route path="/identity" element={<CreateIdentity />} />

        {/* OTHER PAGES */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/opportunity" element={<PostOpportunity />} />
        <Route path="/matching" element={<Matching />} />
        <Route path="/passport" element={<QRPassport />} />

        {/* SAFETY ROUTE */}
        <Route path="*" element={<Home />} />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;