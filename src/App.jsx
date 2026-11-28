import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import NotFound from './pages/Notfind/Notfind'
import Products from './pages/Products/Products'
import AboutUs from './pages/AboutUs/AboutUs'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/products' element={<Products/>}/>
      <Route path='/aboutus' element={<AboutUs/>}/>

       {/* تمام آدرس‌های تعریف‌نشده */}
      <Route path='*' element={<NotFound/>}/>
    </Routes>
  )
}

export default App