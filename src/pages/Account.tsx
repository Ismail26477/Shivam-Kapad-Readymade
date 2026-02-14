import { Link } from "react-router-dom";
import { ArrowLeft, User, Package, MapPin, Heart, LogOut, ChevronRight } from "lucide-react";

const Account = () => {
  const menuItems = [
    { icon: Package, label: "My Orders", path: "/order/ORD001", desc: "Track & manage orders" },
    { icon: Heart, label: "Wishlist", path: "/wishlist", desc: "Your saved items" },
    { icon: MapPin, label: "Addresses", path: "/account", desc: "Manage delivery addresses" },
  ];

  return (
    <div className="pb-20">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-md flex items-center gap-3 px-4 py-3 border-b">
        <Link to="/"><ArrowLeft size={22} /></Link>
        <h1 className="font-display text-lg font-bold">My Account</h1>
      </div>

      {/* Profile */}
      <div className="px-4 py-6 text-center">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
          <User size={32} className="text-primary" />
        </div>
        <h2 className="font-display text-lg font-bold">Guest User</h2>
        <p className="text-xs text-muted-foreground">Welcome to Shivam Kapad</p>
      </div>

      {/* Menu Items */}
      <div className="px-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className="flex items-center gap-3 bg-card rounded-xl p-4 border"
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <item.icon size={18} className="text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
            <ChevronRight size={16} className="text-muted-foreground" />
          </Link>
        ))}
      </div>

      {/* Promo */}
      <div className="mx-4 mt-6 bg-primary text-primary-foreground rounded-xl p-5 text-center">
        <p className="font-display text-lg font-bold">Get 10% Off</p>
        <p className="text-sm opacity-80 mt-1">Use code SHIVAM10 at checkout</p>
      </div>

      {/* Recent Orders Preview */}
      <div className="px-4 mt-6">
        <h3 className="font-display text-base font-bold mb-3">Recent Orders</h3>
        {[
          { id: "ORD001", date: "Feb 10, 2025", status: "Delivered", total: "₹4,999" },
          { id: "ORD002", date: "Feb 5, 2025", status: "In Transit", total: "₹8,999" },
          { id: "ORD003", date: "Jan 28, 2025", status: "Processing", total: "₹1,299" },
        ].map((order) => (
          <Link
            key={order.id}
            to={`/order/${order.id}`}
            className="flex items-center justify-between py-3 border-b last:border-0"
          >
            <div>
              <p className="text-sm font-semibold">{order.id}</p>
              <p className="text-xs text-muted-foreground">{order.date}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold">{order.total}</p>
              <p className={`text-xs font-medium ${
                order.status === "Delivered" ? "text-success" : order.status === "In Transit" ? "text-primary" : "text-gold"
              }`}>{order.status}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Account;
