import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Category from './pages/Category';
import Product from './pages/Product';

function App() {
  return (
    <Router>
      {/* Thanh điều hướng (Menu) chuẩn Website Công Nghệ TechZone */}
      <nav style={{ padding: '10px', background: '#1e1e24', marginBottom: '20px', color: '#fff' }}>
        <Link to="/" style={{ marginRight: '15px', color: '#fff', textDecoration: 'none' }}>Trang Chủ</Link>
        <Link to="/about" style={{ marginRight: '15px', color: '#fff', textDecoration: 'none' }}>Giới Thiệu (Static)</Link>
        <Link to="/contact" style={{ marginRight: '15px', color: '#fff', textDecoration: 'none' }}>Liên Hệ (Static)</Link>
        <Link to="/category/laptop-gaming" style={{ marginRight: '15px', color: '#00adb5', textDecoration: 'none', fontWeight: 'bold' }}>Danh Mục Laptop Gaming (Dynamic)</Link>
        <Link to="/product/101" style={{ color: '#00adb5', textDecoration: 'none', fontWeight: 'bold' }}>Chi Tiết Sản Phẩm ID 101 (Dynamic)</Link>
      </nav>

      <Routes>
        {/* Static Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Dynamic Routes */}
        <Route path="/category/:slug" element={<Category />} />
        <Route path="/product/:id" element={<Product />} />
      </Routes>
    </Router>
  );
}

export default App;