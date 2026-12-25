import "./cart.css";
import CartItem from "../components/cart-item";
import { useEffect } from "react";
import useCart from "../hooks/useCart";

function Cart() {
  const {
    items,
    setItems,
    loading,
    fetchCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    totalCount,
    totalPrice,
  } = useCart();

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <main className="cart-page">
      <section className="cart-stats" aria-label="Cart summary">
        <div className="cart-summary-info">
          <div className="stat-box">
            <span className="stat-label">Items</span>
            <span className="stat-value">{totalCount}</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">Total Price</span>
            <span className="stat-value price">$ {totalPrice}</span>
          </div>
        </div>

        <button type="button" className="create-order-btn">
          Create Order
        </button>
      </section>

      <div className="cart-item-list">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}

export default Cart;
