import catImg from "../assets/cat.jpg";
import "./cart-item.css";
function CartItem({ item }) {
  const { id, title, description, price, quantity, promoCode } = item;

  return (
    <>
      <article className="cart-item">
        <figure className="cart-item-image">
          <img
            src={`https://picsum.photos/seed/product-${id}/400/300`}
            alt="Title"
          />
        </figure>

        <div className="cart-item-info">
          <h3 className="cart-item-title">{title}</h3>
          <p className="description">{description}</p>
          <p className="price">{price}</p>
        </div>

        <div className="quantity-controls" aria-label="Item quantity">
          <button
            type="button"
            className="qty-decrease"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="item-count">{quantity}</span>
          <button
            type="button"
            className="qty-increase"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <div className="promo-code">
          <input
            id="promo-input-1"
            type="text"
            className="promo-input"
            placeholder="Enter code"
            value={promoCode ?? ""}
            onChange={() => {}}
          />
          <button type="button" className="apply-promo">
            Apply
          </button>
        </div>

        <div className="cart-item-actions">
          <button type="button" className="remove">
            Remove
          </button>
        </div>
      </article>
    </>
  );
}

export default CartItem;
