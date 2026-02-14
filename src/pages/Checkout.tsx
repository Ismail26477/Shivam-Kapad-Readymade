import { useStore } from "@/store/useStore";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { useState } from "react";

const Checkout = () => {
  const { cart, cartTotal, discount, clearCart } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [form, setForm] = useState({
    name: "", phone: "", email: "", address: "", city: "", pincode: "", payment: "cod",
  });

  const total = cartTotal();
  const disc = discount();
  const delivery = total > 999 ? 0 : 79;
  const finalTotal = total - disc + delivery;

  if (cart.length === 0 && !orderPlaced) {
    navigate("/cart");
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
        <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mb-4">
          <Check size={32} className="text-success" />
        </div>
        <h2 className="font-display text-2xl font-bold mb-2">Order Placed!</h2>
        <p className="text-sm text-muted-foreground mb-1">Order #ORD{Date.now().toString().slice(-6)}</p>
        <p className="text-sm text-muted-foreground mb-6">Thank you for shopping with us!</p>
        <Link to="/" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-semibold">
          Continue Shopping
        </Link>
        <Link to="/order/ORD001" className="mt-3 text-sm text-primary font-semibold">
          Track Order →
        </Link>
      </div>
    );
  }

  const steps = ["Address", "Payment", "Review"];

  return (
    <div className="pb-24">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-md flex items-center gap-3 px-4 py-3 border-b">
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate("/cart")}><ArrowLeft size={22} /></button>
        <h1 className="font-display text-lg font-bold">Checkout</h1>
      </div>

      {/* Steps */}
      <div className="flex items-center gap-2 px-4 py-4">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
              i + 1 <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}>{i + 1}</div>
            <span className="text-xs font-medium hidden min-[360px]:inline">{s}</span>
            {i < steps.length - 1 && <div className={`flex-1 h-0.5 ${i + 1 < step ? "bg-primary" : "bg-muted"}`} />}
          </div>
        ))}
      </div>

      <div className="px-4">
        {step === 1 && (
          <div className="space-y-3 animate-fade-up">
            <input placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-card border rounded-xl px-4 py-3 text-sm" />
            <input placeholder="Phone *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-card border rounded-xl px-4 py-3 text-sm" />
            <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-card border rounded-xl px-4 py-3 text-sm" />
            <textarea placeholder="Full Address *" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full bg-card border rounded-xl px-4 py-3 text-sm h-20 resize-none" />
            <div className="flex gap-3">
              <input placeholder="City *" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="flex-1 bg-card border rounded-xl px-4 py-3 text-sm" />
              <input placeholder="Pincode *" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} className="flex-1 bg-card border rounded-xl px-4 py-3 text-sm" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3 animate-fade-up">
            {[
              { val: "cod", label: "Cash on Delivery", desc: "Pay when delivered" },
              { val: "upi", label: "UPI Payment", desc: "GPay, PhonePe, Paytm" },
              { val: "card", label: "Credit/Debit Card", desc: "Visa, Mastercard" },
            ].map((opt) => (
              <button
                key={opt.val}
                onClick={() => setForm({ ...form, payment: opt.val })}
                className={`w-full p-4 rounded-xl border text-left transition ${
                  form.payment === opt.val ? "border-primary bg-primary/5" : "border-border"
                }`}
              >
                <p className="text-sm font-semibold">{opt.label}</p>
                <p className="text-xs text-muted-foreground">{opt.desc}</p>
              </button>
            ))}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-fade-up">
            <div className="bg-card rounded-xl p-4 border">
              <p className="text-xs text-muted-foreground mb-1">Delivery to</p>
              <p className="text-sm font-semibold">{form.name}</p>
              <p className="text-xs text-muted-foreground">{form.address}, {form.city} - {form.pincode}</p>
              <p className="text-xs text-muted-foreground">{form.phone}</p>
            </div>
            <div className="bg-card rounded-xl p-4 border space-y-2">
              {cart.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="line-clamp-2 flex-1">{item.product.name} × {item.quantity}</span>
                  <span className="font-semibold ml-2">₹{(item.product.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t pt-2 flex justify-between font-bold text-sm">
                <span>Total</span><span>₹{finalTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-[60px] left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-background/95 backdrop-blur-md border-t px-4 py-3 z-40">
        <button
          onClick={() => {
            if (step < 3) setStep(step + 1);
            else { clearCart(); setOrderPlaced(true); }
          }}
          disabled={step === 1 && (!form.name || !form.phone || !form.address || !form.city || !form.pincode)}
          className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm disabled:opacity-50"
        >
          {step === 3 ? `Place Order — ₹${finalTotal.toLocaleString()}` : "Continue"}
        </button>
      </div>
    </div>
  );
};

export default Checkout;
