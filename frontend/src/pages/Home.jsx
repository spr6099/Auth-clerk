import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

const Home = () => {
  return (
      <div className="min-h-screen font-serif bg-white text-gray-800 antialiased">

      <Navbar />
      <main>
        <Hero />
      </main>
      <Footer/>
    </div>
  );
};

export default Home;
