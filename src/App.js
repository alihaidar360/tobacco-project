import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Shop from "./Shop";
import Contact from "./Contact";
import Blog from "./Blog";
import "./App.css";
import "./signin";
function App() {
  
  return (
    <BrowserRouter>

      {/* TOP BAR */}
      <div className="top">
        <h1 className="brand">ALtobacco</h1>
      </div>   
      <nav className="navbar">
      {/* NAVBAR */}
        <h2 className="logo">AH</h2>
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
    <footer className="footer bg-dark text-light py-5">
      <div className="container">
        <table className="footer-table">
          <tbody>
            <tr>
              {/* Column 1: Company Info */}
              <td className="footer-col">
                <h5 className="footer-brand">ALtobacco</h5>
                <p>Your trusted source for premium tobacco products. Sourced from the finest leaves for an authentic experience.</p>
                <p className="age-disclaimer text-warning">Must be 21+ to purchase. Tobacco use is harmful to health.</p>
              </td>

              {/* Column 2: Combined Links */}
              <td className="footer-col">
                <h5>Links & Support</h5>
                <div className="link-group">
                  <h6>Quick Links</h6>
                  <ul className="list-unstyled">
                    <li><a href="/about" className="text-light">About Us</a></li>
                    <li><a href="/shop" className="text-light">Shop</a></li>
                    <li><a href="/blog" className="text-light">Blog</a></li>
                    <li><a href="/contact" className="text-light">Contact</a></li>
                  </ul>
                </div>
                <div className="link-group">
                  <h6>Customer Service</h6>
                  <ul className="list-unstyled">
                    <li><a href="/shipping" className="text-light">Shipping Info</a></li>
                    <li><a href="/returns" className="text-light">Returns & Exchanges</a></li>
                    <li><a href="/privacy" className="text-light">Privacy Policy</a></li>
                    <li><a href="/terms" className="text-light">Terms of Service</a></li>
                  </ul>
                </div>
              </td>

              {/* Column 3: Newsletter & Social */}
              <td className="footer-col">
                <h5>Stay Connected</h5>
                <p>Subscribe to our newsletter for updates and exclusive offers.</p>
                <form className="d-flex mb-3">
                  <input type="email" className="form-control me-2" placeholder="Your email" />
                  <button className="btn btn-primary" type="submit">Subscribe</button>
                </form>
                <div className="social-icons">
                  <a href="https://www.facebook.com/" className="text-light me-3"><i className="fab fa-facebook-f"></i></a>
                  <a href="https://twitter.com/altobacco" className="text-light me-3"><i className="fab fa-twitter"></i></a>
                  <a href="https://instagram.com/altobacco" className="text-light me-3"><i className="fab fa-instagram"></i></a>
                  <a href="https://linkedin.com/company/altobacco" className="text-light"><i className="fab fa-linkedin-in"></i></a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* Bottom Bar */}
        <hr className="my-4" />
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="mb-0">&copy; 2023 ALtobacco. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="mb-0">Contact: origin.tobacco@gmail.com | Phone: +92 309-9091193</p>
          </div>
        </div>
      </div>
    </footer>
    </BrowserRouter>
  );
}

export default App;