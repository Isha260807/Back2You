import React from "react";
import Navbar from "./Components/Navbar";
import HomePage from "./Components/HomePage";
import AuthToggle from "./Components/AuthToggle";
import ForgotPassword from "./Components/ForgotPassword";
import InstructionPage from "./Components/InstructionPage";
import ReportLostItem from "./Components/ReportLostItem";
import ReportFoundItem from "./Components/ReportFoundItem";




function App() {
  return (
    <div className="min-h-screen bg-[#000b1e] text-white flex flex-col">
      <Navbar />
      <HomePage />
      <AuthToggle/>
      <ForgotPassword/>
      <InstructionPage />
      <ReportLostItem/>
      <ReportFoundItem/>
      
      
    </div>
  );
}

export default App;
