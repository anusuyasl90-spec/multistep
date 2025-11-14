import { useNavigate } from "react-router-dom";

export default function ReviewPage() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Review Your Order</h2>

      <button onClick={() => navigate("../payment")}>Back</button>

      <button style={{ marginLeft: "10px" }} onClick={() => alert("Order Placed!")}>
        Place Order
      </button>
    </div>
  );
}
