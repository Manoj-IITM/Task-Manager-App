import { useState } from 'react';
import { Homepage } from './pages/Homepage/Homepage';
import { PageNotFound} from './pages/PageNotFound/PageNotFound';
import { BrowserRouter,Routes,Route } from 'react-router-dom';


import './App.css'

function App() {
  

  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Homepage />}/>  



        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
    
  )
}

export default App
