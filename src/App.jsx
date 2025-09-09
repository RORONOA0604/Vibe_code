import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function ConsumerDashboard() {
  const [activeTab, setActiveTab] = useState("productList");
  const [products] = useState([
    { name: "Wheat", price: "50", category: "Grains", image: "https://5.imimg.com/data5/ST/QW/MY-38700875/fresh-wheat-crop.jpg" },
    { name: "Rice", price: "60", category: "Grains", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYCb250Mk3GllPRucE3aHi662xZCBInSjDuw&s" },
    { name: "Tomato", price: "30", category: "Vegetables", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp2-wGkyyHymPzZyVJp0RCrZoq8CWR0dsAlg&s" },
    { name: "Potato", price: "25", category: "Vegetables", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG90YXRvfGVufDB8fDB8fHww" },
    { name: "Carrot", price: "40", category: "Vegetables", image: "https://www.hhs1.com/hubfs/carrots%20on%20wood-1.jpg" },
  ]);

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedQuantities, setSelectedQuantities] = useState({});

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const handleOrder = (product, quantity) => {
    const newOrder = {
      id: Date.now(),
      product: product.name,
      image: product.image,
      quantity,
      status: "Placed",
      time: new Date().toISOString()
    };
    setOrders([...orders, newOrder]);
    toast.success("Item added to cart");
  };

  const handleCancelOrder = (orderId) => {
    const now = new Date();
    const order = orders.find(o => o.id === orderId);
    const orderTime = new Date(order.time);
    const hoursDiff = (now - orderTime) / (1000 * 60 * 60);

    if (hoursDiff <= 3) {
      setOrders(orders.filter(order => order.id !== orderId));
    } else {
      toast.error("Cannot cancel after 3 hours");
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "productList":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product, index) => (
              <div key={index} className="border p-4 rounded bg-green-50 shadow hover:shadow-lg transition">
                <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded mb-2" />
                <p><strong>Name:</strong> {product.name}</p>
                <p><strong>Price:</strong> ₹{product.price}/kg</p>
                <p><strong>Category:</strong> {product.category}</p>
                <select
                  className="mt-2 p-1 border rounded w-full"
                  value={selectedQuantities[product.name] || ""}
                  onChange={(e) => setSelectedQuantities({ ...selectedQuantities, [product.name]: e.target.value })}
                >
                  <option value="">Select Quantity</option>
                  <option value="0.5kg">0.5kg</option>
                  <option value="1kg">1kg</option>
                  <option value="2kg">2kg</option>
                </select>
                <button
                  onClick={() => handleOrder(product, selectedQuantities[product.name])}
                  disabled={!selectedQuantities[product.name]}
                  className="mt-2 w-full bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 disabled:bg-green-300"
                >
                  Order
                </button>
              </div>
            ))}
          </div>
        );
      case "orders":
        return (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <p>No orders placed yet.</p>
            ) : (
              orders.map(order => (
                <div key={order.id} className="border p-4 rounded bg-green-50 shadow">
                  <div className="flex items-center space-x-4">
                    <img src={order.image} alt={order.product} className="w-24 h-24 object-cover rounded" />
                    <div>
                      <p><strong>Product:</strong> {order.product}</p>
                      <p><strong>Quantity:</strong> {order.quantity}</p>
                      <p><strong>Status:</strong> {order.status}</p>
                      <p className="text-sm text-gray-500 italic">* You can only cancel within 3 hours of booking</p>
                      {order.status === "Placed" && (
                        <button
                          onClick={() => handleCancelOrder(order.id)}
                          className="mt-2 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <Toaster position="bottom-center" />

      {/* Header */}
      <header className="bg-green-700 text-white p-4 text-2xl font-bold text-center">
        Krishi Mitra - Consumer
      </header>

      {/* Flash News */}
      <div className="bg-green-100 text-green-800 p-2 text-center font-semibold">
        🌾 Flash News: Fresh produce now available with exciting discounts!
      </div>

      {/* Main Section */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-green-50 p-4 border-r border-green-200">
          <nav className="space-y-4">
            <button
              className={`w-full text-left p-2 rounded ${
                activeTab === "productList" ? "bg-green-200 font-bold" : "hover:bg-green-100"
              }`}
              onClick={() => setActiveTab("productList")}
            >
              Browse Products
            </button>
            <button
              className={`w-full text-left p-2 rounded ${
                activeTab === "orders" ? "bg-green-200 font-bold" : "hover:bg-green-100"
              }`}
              onClick={() => setActiveTab("orders")}
            >
              My Orders
            </button>
          </nav>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
