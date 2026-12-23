import "./orders.css";
import OrderCard from "../components/order-card";

function Orders() {
  return (
    <>
      <div className="orders-list">
        <OrderCard />
        <OrderCard />
        <OrderCard />
        <OrderCard />
        <OrderCard />
        <OrderCard />
      </div>
    </>
  );
}

export default Orders;
