import catImg from "../assets/cat.jpg";
import "./cart-item.css";
function OrderItem() {
  return (
    <>
      <article className="cart-item">
        <figure className="cart-item-image">
          <img src={catImg} alt="Title" />
        </figure>

        <div className="cart-item-info">
          <h3 className="cart-item-title">Title</h3>
          <p className="description">
            very good product bla bla bla bla bla bla bla bla bla bla bla bla
            bla bla bla bla
          </p>
          <p className="price">200</p>
        </div>

        <div className="promo-code">
          <label htmlFor="promo-input-1" className="promo-label">
            Promo Code
          </label>
          <input
            id="promo-input-1"
            type="text"
            className="promo-input"
            placeholder="Enter code"
          />
          <button type="button" className="apply-promo">
            Apply
          </button>
        </div>

        <div className="cart-item-actions">
          <button type="button" className="details">
            Details
          </button>
          <button type="button" className="remove">
            Remove
          </button>
        </div>
      </article>
    </>
  );
}

export default OrderItem;
