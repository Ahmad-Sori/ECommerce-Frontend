import { useState } from "react";
import useAuth from "../hooks/useAuth";
import "./product-card.css";

function ProductCard({ product }) {
  const { id, name, description, price, userId: ownerId } = product;
  const { loggedUser, authFetch } = useAuth();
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
              setIsLoading(true);
              authFetch(
                `https://localhost:7096/api/carts/${loggedUser?.cartId}/items/${id}`,
                {
                  method: "POST",
                },
              )
                .then((res) => {
                  if (!res.ok) {
                    throw new Error(`Request failed with status ${res.status}`);
                  }
                  return res.json();
                })
                .then((data) => {
                  console.log(data);
                })
                .catch((err) => {
                  console.log(err.message);
                })
                .finally(() => {
                  setIsLoading(false);
                });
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
