import "./header.css";
import logo from "../assets/logo.png";
import { NavLink } from "react-router";
import useCart from "../hooks/useCart";
import { useEffect } from "react";
import useAuth from "../hooks/useAuth";

function Header() {
  const { totalCount, fetchCart } = useCart();
  const { loggedUser } = useAuth();

  useEffect(() => {
    if (!loggedUser?.cartId) return;
    fetchCart().catch(() => {});
  }, [loggedUser?.cartId]);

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
          🛒 <span>{totalCount}</span>
        </a>

        <a href="/account" aria-label="Personal Account">
          👤
        </a>
      </div>
    </header>
  );
}

export default Header;
