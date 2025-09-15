import React from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import InvoiceList from './components/InvoiceList';
import Footer from './components/Footer';
import { WifiIcon, CellularIcon } from './components/Icons';

function App() {
  return (
    <div className="min-h-screen  bg-light-grey max-w-md mx-auto relative">
      {/* Status Bar */}
      <div className="flex justify-between items-center pt-5 px-12 py-3" style={{ background: "#e8cde7" }}>
        <div className="text-dark-grey z-50 fixed font-sf-pro font-semibold text-base">9:41</div>
        <div className="flex items-center gap-3 text-black">
          {/* 📶 Signal Icon */}
          <div className="flex fixed z-50 items-end gap-[2px]" style={{ marginLeft: "280px" }}>
            <div className="w-[3px] h-[4px] bg-black rounded-sm"></div>
            <div className="w-[3px] h-[6px] bg-black rounded-sm"></div>
            <div className="w-[3px] h-[8px] bg-black rounded-sm"></div>
            <div className="w-[3px] h-[10px] bg-black rounded-sm"></div>
          </div>

          {/* 📡 WiFi Icon */}
          <div className="fixed z-50  w-[18px] h-[18px] mt-2 " style={{ marginLeft: "305px" }}>
            <div className="absolute inset-0 rounded-full border-[2px] border-black border-b-transparent border-l-transparent border-r-transparent"></div>
            <div className="absolute inset-[4px] rounded-full border-[2px] border-black border-b-transparent border-l-transparent border-r-transparent"></div>
            <div className="absolute inset-[8px] rounded-full border-[2px] border-black border-b-transparent border-l-transparent border-r-transparent"></div>
          </div>


          {/* 🔋 Battery Icon */}
          <div className="flex fixed z-50  items-center" style={{ marginLeft:"325px"}} >
            <div className="w-[25px] h-[13px] rounded-[4.3px] flex items-center" style={{ border: " 1px solid #8b7b8a",}}>
              <div className="w-[23px] h-[10.5px] rounded-[4.5px] opacity-95" style={{ background:"black"}}></div>
            </div>
            <div className="w-[1.33px] h-[4.08px] rounded-br-[100px] rounded-tr-[100px] rotate-0 opacity-100" style={{ border: "1.5px solid #8b7b8a" }}></div>
          </div>
        </div>  
      </div>

      {/* Header */}
      <Header />

      {/* Main Content with Gradient Background */}
      <div className="relative">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-header opacity-20 h-96"></div>

        {/* Dashboard Section */}
        <div className="relative px-1.5 pt-8 pl-0 pr-0 " >
          <Dashboard />
        </div>

        {/* Invoice List Section */}
        <div className="relative px-1.5 pb-8">
          <InvoiceList />
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;