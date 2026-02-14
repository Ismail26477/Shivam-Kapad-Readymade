import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Search, ShoppingBag, X, ChevronRight } from "lucide-react";
import { useStore } from "@/store/useStore";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = useStore((s) => s.cartCount());

  const menuItems = [
    { label: "Women", path: "/category/women" },
    { label: "Men", path: "/category/men" },
    { label: "Kids", path: "/category/kids" },
    { label: "Bridal", path: "/category/bridal" },
    { label: "Festive", path: "/category/festive" },
    { label: "Lookbook", path: "/lookbook" },
    { label: "Track Order", path: "/order/ORD001" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => setMenuOpen(true)} className="p-1">
            <Menu size={22} />
          </button>
          <Link to="/" className="text-center">
            <h1 className="font-display text-base font-bold tracking-wide leading-tight">
              Shivam Kapad
            </h1>
            <p className="text-[9px] text-muted-foreground tracking-[0.2em] uppercase">
              & Readymade
            </p>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/search"><Search size={20} /></Link>
            <Link to="/cart" className="relative">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-accent text-accent-foreground text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Side Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100]">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setMenuOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[280px] bg-background animate-slide-in shadow-xl">
            <div className="flex items-center justify-between p-4 border-b">
              <div>
                <h2 className="font-display text-lg font-bold">Menu</h2>
              </div>
              <button onClick={() => setMenuOpen(false)}><X size={22} /></button>
            </div>
            <div className="py-2">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-muted transition-colors"
                >
                  <span className="font-medium">{item.label}</span>
                  <ChevronRight size={16} className="text-muted-foreground" />
                </Link>
              ))}
            </div>
            <div className="absolute bottom-8 left-0 right-0 px-5">
              <div className="bg-primary text-primary-foreground rounded-lg p-4 text-center">
                <p className="text-sm font-semibold">Use code SHIVAM10</p>
                <p className="text-xs opacity-80">Get 10% off your first order</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
