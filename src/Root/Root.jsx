import React from "react";
import Navbar from "../Componentes/Navbar";
import { Outlet } from "react-router";
import Footer from "../Componentes/Footer";

const Root = () => {
  return (
    <div className="container mx-auto">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Root;
