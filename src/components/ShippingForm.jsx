import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function ShippingForm() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (name.trim() === "") {
      alert("Please enter your name");
      return;
    }
    navigate("../payment");  // go to Step 2
  };

  return (
    <div>
      <h2>Shipping Information</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>Continue to Payment</button>
    </div>
  );
}
