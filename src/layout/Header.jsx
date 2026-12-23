import "./header.css";
import logo from "../assets/logo.png";
import { NavLink } from "react-router";
function Header() {
  return (
    <header>
      <a href="/" className="logo">
        <img src={logo} alt="DelugeShop" />
      </a>

      <nav aria-label="Main Navigation">
        <NavLink to="/products" className="nav-link">
          Products
        </NavLink>
        <NavLink to="/orders" className="nav-link">
          Orders
        </NavLink>
      </nav>

      <div className="user-actions">
        <a href="/cart" aria-label="Personal Cart">
          🛒 <span>(3)</span>
        </a>

        <a href="/account" aria-label="Personal Account">
          👤
        </a>
      </div>
    </header>
  );
}

export default Header;
