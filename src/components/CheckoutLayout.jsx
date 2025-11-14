import { Outlet, NavLink } from "react-router-dom";

export default function CheckoutLayout() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Checkout</h1>

      {/* Progress Bar */}
      <div style={{ marginBottom: "20px" }}>
        <NavLink to="shipping">Step 1: Shipping</NavLink> {" > "}
        <NavLink to="payment">Step 2: Payment</NavLink> {" > "}
        <NavLink to="review">Step 3: Review</NavLink>
      </div>

      {/* Step Content */}
      <Outlet />
    </div>
  );
}
