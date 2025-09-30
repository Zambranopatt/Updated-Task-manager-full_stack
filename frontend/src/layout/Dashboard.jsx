import React from "react";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <section className="h-screen bg-gray-100 ">
      <header>
        <Header />
      </header>
      <main className="p-10">
        <Outlet />
      </main>
    </section>
  );
};

export default Dashboard;
