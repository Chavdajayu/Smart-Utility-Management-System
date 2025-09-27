import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Dashboard from './pages/Dashboard'
import Navigation from './components/Navigation'
import ProductInfo from './components/ProductInfo'
import Usage from './components/Usage'
import Partner from './components/Partner'
import Contact from './components/Contact'
import Login from './pages/Login'
import { FilterProvider } from './context/FilterContext'

function App() {
  return (
    <Router>
      <FilterProvider>
        <div className="min-h-screen flex flex-col">
          <Navigation />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/Home" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/ProductInfo" element={<ProductInfo />} />
              <Route path="/Usage" element={<Usage />} />
              <Route path="/Partner" element={<Partner />} />
              <Route path="/Contact" element={<Contact />} />
              <Route path="/Login" element={<Login />} />
            </Routes>
          </main>
        </div>
      </FilterProvider>
    </Router>
  )
}

export default App
