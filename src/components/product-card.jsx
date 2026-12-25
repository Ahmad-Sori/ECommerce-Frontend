import { useState } from "react";
import useAuth from "../hooks/useAuth";
import "./product-card.css";
import useCart from "../hooks/useCart";

function ProductCard({ product }) {
  const { id, name, description, price, userId: ownerId } = product;
  const { loggedUser } = useAuth();
  const { addItem } = useCart();
  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      <article className="product-card">
        <figure className="product-image">
          <img
            src={`https://picsum.photos/seed/product-${id}/400/300`}
            alt=""
          />
        </figure>
        <h3 className="product-title">{name}</h3>
        <p className="description">{description} </p>
        <p className="price">{price}</p>
        <div className="buttons">
          <button
            disabled={loggedUser?.id === ownerId}
            className="add"
            onClick={() => {
              addItem(id);
            }}
          >
            {isLoading ? "Adding to Cart!" : "Add"}
          </button>
        </div>
      </article>
    </>
  );
}

export default ProductCard;
