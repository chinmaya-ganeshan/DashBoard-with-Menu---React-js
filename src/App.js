import {BrowserRouter, Routes, Route} from 'react-router-dom';
import DashMenu from './Components/DashMenu';
import StringCheck from './Components/js';
import DashMenu2 from './Components/DashMenu2';
import DashMenu3 from './Components/DashMenu3';
// import React, { useState} from "react";
 

function App() {

  
  // const [info, setInfo] = useState({ "A" : "BTDSCAN", "B" : "STDCIF", "C" : "B8053","D" : "CIM01", "E" : "CIM02","F" : "CIM03"})


  return (
    
    <BrowserRouter>
    <div className="App">
     <Routes>
       <Route path="/" element={<DashMenu/>}/> 
       <Route path="/1" element={<StringCheck/>}/> 
         {/* <Route path="/2" element={<DashMenu2 info= {info}/>}/>  */}
         <Route path="/2" element={<DashMenu2 />}/> 
          <Route path="/3" element={<DashMenu3 />}/> 
     </Routes>
    </div>
   </BrowserRouter>
  );
}

export default App;