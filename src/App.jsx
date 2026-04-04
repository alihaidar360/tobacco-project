import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Shop from "./Shop";
import Contact from "./Contact";
import Blog from "./Blog";
import "./App.css";
function App() {
  
  return (
    <BrowserRouter>

      {/* TOP BAR */}
      {/* <div className="top">
        <h1 className="brand">ALtobacco</h1>
      </div>    */}
      <nav className="navbar">
      {/* NAVBAR */}
        <h2 className="logo">ALtobacco</h2>
        <Link className = "nav-links" to="/">Home</Link>
        <Link className = "nav-links" to="/about">About Us</Link>
        <Link className = "nav-links" to="/shop">Shop</Link>
        <Link className = "nav-links" to="/contact">Contact Us</Link>
        <Link className = "nav-links" to="/blog">Blog</Link>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
      <footer className="footer">
      

      <div className="footer-columns">
        <div className="column">
          <h3>ALtobacco</h3>
          <p>Lahore, Pakistan</p>
          <p>Call us: +92 309 9091193</p>
          <p>Email: origin.tobacco@gmail.com</p>
        </div>

       
        <div className="column">
          <h3>ALtobacco Service</h3>
          <ul>
           <Link className="footer-links" to="/">Home</Link>
           <Link className="footer-links" to="/about">About Us</Link>
           <Link className="footer-links" to="/shop">Shop</Link>
           <Link className="footer-links" to="/contact">Contact Us</Link>
           <Link className="footer-links" to="/blog">Blog</Link>
          </ul>
        </div>

        <div className="column">
          <h3>Customer Care</h3>
          <ul>
            <li>Secure Delivery</li>
            <li>East Return</li>
            <li>Clear Terms</li>
            <li>Data Protected</li>
            <li>Customer Support</li>
          </ul>
        </div>

        <div className="column">
          <h3>Follow Us</h3>
          <ul className="social">
           <Link className="footer-links" to="https://www.linkedin.com/in/ali-haidar-423b8a39b?utm_source=share&utm_campaign">LinkedIn</Link>
           <Link className="footer-links" to="https://www.facebook.com/share/1HZYJB3LNa/">Facebook</Link>
           <Link className="footer-links" to="https://www.instagram.com/ali_haidar360?igsh=c2ZhaThnaTBpbG13">Instagram</Link>
          
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>©2026 ALtobacco | All right reserved</p>
        
      </div>
    </footer>
    </BrowserRouter>
  );
}

export default App;