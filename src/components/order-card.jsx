import "./order-card.css";

function OrderCard() {
  return (
    <>
      <article className="order-card">
        <h3 className="product-title">Title</h3>
        <p className="description"></p>
        <p className="total-price">200</p>
        <p className="create-date">200</p>
        <div className="buttons">
          <button className="checkout">checkout</button>
          <button className="cancel">cancel</button>
          <button className="details">Details</button>
        </div>
      </article>
    </>
  );
}

export default OrderCard;
