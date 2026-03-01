import { Link } from "react-router-dom";
import "./Navbar.css";
const Navbar = () => {
  return (
    <nav className="navbar">
      <ul className="links">
        <div>
        <Link to="/">Home</Link>  
        <Link to="/services">Services</Link> 
        <Link to="/contact">Contact Us</Link>
      </div>
      </ul>
    </nav>
  );
};

export default Navbar;