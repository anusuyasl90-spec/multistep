import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CheckoutLayout from "./components/CheckoutLayout";
import ShippingForm from "./components/ShippingForm";
import PaymentForm from "./components/PaymentForm";
import ReviewPage from "./components/ReviewPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/checkout" element={<CheckoutLayout />}>

          {/* Index redirect → Step 1 */}
          <Route index element={<Navigate to="shipping" replace />} />

          <Route path="shipping" element={<ShippingForm />} />
          <Route path="payment" element={<PaymentForm />} />
          <Route path="review" element={<ReviewPage />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
