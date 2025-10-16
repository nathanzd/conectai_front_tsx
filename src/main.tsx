import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.tsx'
import Login from './assets/components/pages/login.tsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Create_Account from './assets/components/pages/create_account.tsx'
import TestPage from './assets/components/pages/test_page.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}  />
        <Route path='/login' element={<Login/>}  />
        <Route path='/test' element={<TestPage/>}  />
        <Route path='/create-account' element={<Create_Account/>}  />
      </Routes>
    </BrowserRouter>
    
  </StrictMode>,
)
