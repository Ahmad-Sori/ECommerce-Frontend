import "./cart-item.css";
import useCart from "../hooks/useCart";
import { useState } from "react";

function CartItem({ item }) {
  const {
    id: itemId,
    title,
    description,
    price,
    quantity,
    promoCode,
    discountedPrice,
  } = item;

  const { increaseQuantity, decreaseQuantity, removeItem, applyPromocode } =
    useCart();

  const [code, setCode] = useState(promoCode);
  return (
    <>
      <article className="cart-item">
        <figure className="cart-item-image">
          <img
            src={`https://picsum.photos/seed/product-${itemId}/400/300`}
            alt="Title"
          />
        </figure>

        <div className="cart-item-info">
          <h3 className="cart-item-title">{title}</h3>
          <p className="description">{description}</p>
          {promoCode ? (
            <p className="price-row">
              <del className="price old">{price}</del>
              <ins className="price">{discountedPrice}</ins>
            </p>
          ) : (
            <p className="price">{price}</p>
          )}
        </div>

        <div className="quantity-controls" aria-label="Item quantity">
          <button
            type="button"
            className="qty-decrease"
            aria-label="Decrease quantity"
            onClick={() => {
              if (quantity <= 1) {
                console.warn("Cant decrease quantity below 1 item");
                return;
              }

              decreaseQuantity(itemId);
            }}
          >
            -
          </button>
          <span className="item-count">{quantity}</span>
          <button
            type="button"
            className="qty-increase"
            aria-label="Increase quantity"
            onClick={() => {
              increaseQuantity(itemId);
            }}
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
            value={code ?? ""}
            onChange={(e) => {
              setCode(e.target.value.trim());
            }}
          />
          <button
            type="button"
            className="apply-promo"
            onClick={() => {
              applyPromocode(itemId, code);
            }}
          >
            Apply
          </button>
        </div>

        <div className="cart-item-actions">
          <button
            type="button"
            className="remove"
            onClick={() => {
              removeItem(itemId);
            }}
          >
            Remove
          </button>
        </div>
      </article>
    </>
  );
}

export default CartItem;
