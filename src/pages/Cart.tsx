import { useStore } from "@/store/useStore";
import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, Trash2, Tag, ShoppingBag } from "lucide-react";
import { useState } from "react";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, applyCoupon, removeCoupon, coupon, discount } = useStore();
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  const total = cartTotal();
  const disc = discount();
  const delivery = total > 999 ? 0 : 79;
  const finalTotal = total - disc + delivery;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
        <ShoppingBag size={48} className="text-muted-foreground mb-4" />
        <h2 className="font-display text-xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-sm text-muted-foreground mb-4">Add items to get started</p>
        <Link to="/" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-semibold">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-md flex items-center gap-3 px-4 py-3 border-b">
        <Link to="/"><ArrowLeft size={22} /></Link>
        <h1 className="font-display text-lg font-bold">Cart ({cart.length})</h1>
      </div>

      <div className="px-4 py-3 space-y-3">
        {cart.map((item) => (
          <div key={item.product.id + item.size} className="flex gap-3 bg-card rounded-xl p-3 border">
            <Link to={`/product/${item.product.id}`}>
              <img src={item.product.image} alt={item.product.name} className="w-20 h-24 object-cover rounded-lg" />
            </Link>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium line-clamp-2">{item.product.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Size: {item.size}{item.color ? ` • ${item.color}` : ""}</p>
              <p className="text-sm font-bold mt-1">₹{item.product.price.toLocaleString()}</p>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center border rounded-lg">
                  <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1.5"><Minus size={14} /></button>
                  <span className="px-2 text-xs font-semibold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1.5"><Plus size={14} /></button>
                </div>
                <button onClick={() => removeFromCart(item.product.id)} className="p-1.5 text-sale"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Coupon */}
      <div className="px-4 py-3">
        {coupon ? (
          <div className="flex items-center justify-between bg-success/10 rounded-xl p-3">
            <div className="flex items-center gap-2">
              <Tag size={16} className="text-success" />
              <span className="text-sm font-semibold text-success">{coupon} applied</span>
            </div>
            <button onClick={removeCoupon} className="text-xs text-sale font-semibold">Remove</button>
          </div>
        ) : (
          <div>
            <div className="flex gap-2">
              <input
                value={couponInput}
                onChange={(e) => { setCouponInput(e.target.value); setCouponError(""); }}
                placeholder="Coupon code"
                className="flex-1 bg-card border rounded-xl px-3 py-2.5 text-sm"
              />
              <button
                onClick={() => {
                  if (!applyCoupon(couponInput)) setCouponError("Invalid code");
                }}
                className="bg-primary text-primary-foreground px-4 rounded-xl text-sm font-semibold"
              >
                Apply
              </button>
            </div>
            {couponError && <p className="text-xs text-sale mt-1">{couponError}</p>}
            <p className="text-xs text-muted-foreground mt-1">Try: SHIVAM10</p>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="px-4 py-3 space-y-2">
        <div className="flex justify-between text-sm"><span>Subtotal</span><span>₹{total.toLocaleString()}</span></div>
        {disc > 0 && <div className="flex justify-between text-sm text-success"><span>Discount</span><span>-₹{disc.toLocaleString()}</span></div>}
        <div className="flex justify-between text-sm"><span>Delivery</span><span>{delivery === 0 ? "Free" : `₹${delivery}`}</span></div>
        <div className="border-t pt-2 flex justify-between font-bold"><span>Total</span><span>₹{finalTotal.toLocaleString()}</span></div>
      </div>

      <div className="fixed bottom-[60px] left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-background/95 backdrop-blur-md border-t px-4 py-3 z-40">
        <Link
          to="/checkout"
          className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2"
        >
          Checkout — ₹{finalTotal.toLocaleString()}
        </Link>
      </div>
    </div>
  );
};

export default Cart;
