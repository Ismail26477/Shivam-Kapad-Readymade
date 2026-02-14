import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Package, Truck, CheckCircle, Clock, MapPin } from "lucide-react";

interface OrderStep {
  label: string;
  date: string;
  done: boolean;
  icon: typeof Package;
}

const orderData: Record<string, { status: string; steps: OrderStep[]; address: string }> = {
  ORD001: {
    status: "Delivered",
    address: "123, Market Street, Mumbai - 400001",
    steps: [
      { label: "Order Placed", date: "Feb 10, 2025", done: true, icon: Package },
      { label: "Confirmed", date: "Feb 10, 2025", done: true, icon: CheckCircle },
      { label: "Shipped", date: "Feb 11, 2025", done: true, icon: Truck },
      { label: "Delivered", date: "Feb 13, 2025", done: true, icon: MapPin },
    ],
  },
  ORD002: {
    status: "In Transit",
    address: "456, Ring Road, Delhi - 110001",
    steps: [
      { label: "Order Placed", date: "Feb 5, 2025", done: true, icon: Package },
      { label: "Confirmed", date: "Feb 5, 2025", done: true, icon: CheckCircle },
      { label: "Shipped", date: "Feb 7, 2025", done: true, icon: Truck },
      { label: "Delivered", date: "Expected Feb 14", done: false, icon: MapPin },
    ],
  },
  ORD003: {
    status: "Processing",
    address: "789, Station Road, Pune - 411001",
    steps: [
      { label: "Order Placed", date: "Jan 28, 2025", done: true, icon: Package },
      { label: "Confirmed", date: "Jan 28, 2025", done: true, icon: CheckCircle },
      { label: "Shipped", date: "Pending", done: false, icon: Truck },
      { label: "Delivered", date: "Pending", done: false, icon: MapPin },
    ],
  },
};

const OrderTracking = () => {
  const { id } = useParams<{ id: string }>();
  const order = orderData[id || ""] || orderData.ORD001;
  const doneCount = order.steps.filter((s) => s.done).length;
  const progress = (doneCount / order.steps.length) * 100;

  return (
    <div className="pb-20">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-md flex items-center gap-3 px-4 py-3 border-b">
        <Link to="/account"><ArrowLeft size={22} /></Link>
        <h1 className="font-display text-lg font-bold">Order {id}</h1>
      </div>

      {/* Status card */}
      <div className="mx-4 mt-4 bg-card rounded-xl p-5 border">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-muted-foreground">Status</p>
            <p className={`text-lg font-bold ${
              order.status === "Delivered" ? "text-success" : order.status === "In Transit" ? "text-primary" : "text-gold"
            }`}>{order.status}</p>
          </div>
          <Clock size={20} className="text-muted-foreground" />
        </div>
        {/* Progress bar */}
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-success rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Timeline */}
      <div className="px-4 mt-6">
        <h3 className="font-display text-base font-bold mb-4">Tracking Timeline</h3>
        <div className="space-y-0">
          {order.steps.map((step, i) => (
            <div key={step.label} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step.done ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  <step.icon size={18} />
                </div>
                {i < order.steps.length - 1 && (
                  <div className={`w-0.5 h-12 ${step.done ? "bg-success" : "bg-muted"}`} />
                )}
              </div>
              <div className="pt-2">
                <p className={`text-sm font-semibold ${step.done ? "" : "text-muted-foreground"}`}>{step.label}</p>
                <p className="text-xs text-muted-foreground">{step.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Delivery address */}
      <div className="mx-4 mt-6 bg-card rounded-xl p-4 border">
        <p className="text-xs text-muted-foreground mb-1">Delivery Address</p>
        <p className="text-sm">{order.address}</p>
      </div>

      {/* Actions */}
      <div className="px-4 mt-6 space-y-2">
        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 rounded-xl bg-success text-success-foreground font-semibold text-sm flex items-center justify-center gap-2"
        >
          💬 WhatsApp Support
        </a>
        <Link
          to="/"
          className="w-full py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold text-sm flex items-center justify-center"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderTracking;
