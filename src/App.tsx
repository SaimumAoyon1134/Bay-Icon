import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { NotFound } from "./components/NotFound";
import { Home_page } from "./pages/Home_page";
import Service_page from "./pages/Service_page";
import { About_page } from "./pages/About_page";
import PlanDetail from "./components/PlanDetail";
import Contact_page from "./pages/Contact_page";

import Kolatoli_page from "./pages/Kolatoli_page";
import Sugandha_page from "./pages/Sugandha_page";
import About_leader from "./pages/About_leader";

import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home_page />} />
        <Route path="/services" element={<Service_page />} />
        <Route path="/about" element={<About_page />} />
        <Route path="/contact" element={<Contact_page />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/plan/:planName" element={<PlanDetail />} />
        <Route path="/kolatoli" element={<Kolatoli_page />} />
        <Route path="/sugandha" element={<Sugandha_page />} />
        <Route path="/ourleader" element={<About_leader />} />
   
      </Routes>
    </BrowserRouter>
  );
}

export default App;
