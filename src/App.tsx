import './App.css'

import { Routes, Route } from 'react-router'

import Home from './pages/HomePage'
import CardPage from './pages/CardPage'

function App() {
  return (
    
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cardpage/:busID" element={<CardPage />} />
      <Route path="/cardpage/:busID" element={<CardPage />} />
      <Route path="/cardpage/:busID" element={<CardPage />} />

      <Route path="*" element={<h1>找不到此頁面</h1>} />
    </Routes>



    // <main className='app-container'>

    // <div>
    //   <h1>公車資訊查詢</h1>
    //   <button>
    //     查詢附近站牌
    //   </button>
    //   <p>revision: 4</p>
    //   <p>add cards</p>
    // </div>

    // <div className="card-container">
    //   <div className="card">
    //     <h2>公車 1</h2>
    //     <p>706</p>
    //   </div>

    //   <div className="card">
    //     <h2>公車 2</h2>
    //     <p>311</p>
    //   </div>

    //   <div className="card">
    //     <h2>公車 3</h2>
    //     <p>綠2右</p>
    //   </div>

    // </div>

    // </main>
  )
}

export default App