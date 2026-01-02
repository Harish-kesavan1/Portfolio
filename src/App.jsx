import React from "react";
import { Routes,  } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
// import Footer from "./components/footer";

function App() {
  return (
  <>
       {/* <Routes> */}
        <Navbar />
        <Hero />
    
            
        {/* <Footer/> */}
            {/* </Routes> */}
        
    </>
    );
 }
export default App;