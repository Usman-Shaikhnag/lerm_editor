import React from 'react';
import DocumentLayout from './components/Layout/DocumentLayout';
import './App.css';
import NotFound from './components/NotFound';
import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';
function App() {
  console.log("first")
  return (
    // <div className="app">
    //   <DocumentLayout />
      
    // </div>
    <>
      <BrowserRouter>
        {/* <TemperatureMonitoring /> */}
        <Routes>
          <Route path="/" element={<DocumentLayout preview={false}/>}/>
          <Route path="/template/*" element={<DocumentLayout preview={true}/>}/>
          <Route path="/*" element={<NotFound />}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
