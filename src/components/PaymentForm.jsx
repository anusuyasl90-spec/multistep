import { useNavigate } from "react-router-dom";

export default function PaymentForm() {
  const navigate = useNavigate();

  const handlePayment = () => {
    navigate("../review");  // go to Step 3
  };

  return (
    <div>
      <h2>Payment</h2>

      <button onClick={handlePayment}>Continue to Review</button>
    </div>
  );
}
