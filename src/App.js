import React from 'react';
import './App.css';
import { BrowserRouter,Route,Routes } from 'react-router-dom';

import Aboutwhoweare from './components/Aboutwhoweare.js';
import Home from './components/Home.js';
import ContactForm from './components/ContactForm.js';
// import Products from './components/Products.js';
import Products from './components/Products.js';
import Team from './components/Team.js';
import Achievements from './components/Achievements.js';
import Prodsurgikot from './components/Prodsurgikot.js';
import Prodcheri from './components/Prodcheri.js';
import Gallary from './components/Gallary.js';
// import Award from './components/Award.js';

function App() {
  return (
    
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Aboutwhoweare" element={<Aboutwhoweare />} />
            <Route path="/Products" element={<Products/>} />
            <Route path="/Team" element={<Team/>} />
            <Route path="/Achievements" element={<Achievements/>} />
            <Route path="/ContactForm" element={<ContactForm />} />
            <Route path="/Gallary" element={<Gallary />} />
            <Route path="/ProdSurgikot" element={<Prodsurgikot />} />
            <Route path="/Prodcheri" element={<Prodcheri />} />
            {/* <Route path="/Award" element={<Award />} /> */}
          </Routes>
        
        </BrowserRouter>
      </div>
        




    
  );
}

export default App;
