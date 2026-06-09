import { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  Clock3,
  Filter,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  X,
} from "lucide-react";

const categories = [
  "All",
  "Fruits & Veggies",
  "Dairy",
  "Snacks",
  "Beverages",
  "Bakery",
  "Frozen",
  "Cleaning",
  "Personal Care",
];

const products = [
  {
    id: 1,
    name: "Fresh Bananas",
    category: "Fruits & Veggies",
    image: "https://placehold.co/240x180/fff3c4/222?text=Bananas",
    weight: "6 pcs",
    price: 48,
    originalPrice: 60,
    discount: 20,
    brand: "Farm Fresh",
    inStock: true,
  },
  {
    id: 2,
    name: "Red Apples",
    category: "Fruits & Veggies",
    image: "https://placehold.co/240x180/ffe1e7/222?text=Apples",
    weight: "4 pcs",
    price: 129,
    originalPrice: 159,
    discount: 19,
    brand: "Himalaya Farms",
    inStock: true,
  },
  {
    id: 3,
    name: "Tomatoes",
    category: "Fruits & Veggies",
    image: "https://placehold.co/240x180/ffe3dc/222?text=Tomatoes",
    weight: "500 g",
    price: 32,
    originalPrice: 42,
    discount: 24,
    brand: "Daily Veg",
    inStock: true,
  },
  {
    id: 4,
    name: "Amul Milk",
    category: "Dairy",
    image: "https://placehold.co/240x180/e6f7ff/222?text=Milk",
    weight: "1 L",
    price: 68,
    originalPrice: 72,
    discount: 6,
    brand: "Amul",
    inStock: true,
  },
  {
    id: 5,
    name: "Greek Yogurt",
    category: "Dairy",
    image: "https://placehold.co/240x180/f5eeff/222?text=Yogurt",
    weight: "400 g",
    price: 145,
    originalPrice: 180,
    discount: 19,
    brand: "Epigamia",
    inStock: true,
  },
  {
    id: 6,
    name: "Paneer Block",
    category: "Dairy",
    image: "https://placehold.co/240x180/fff8df/222?text=Paneer",
    weight: "200 g",
    price: 92,
    originalPrice: 110,
    discount: 16,
    brand: "Milky Mist",
    inStock: true,
  },
  {
    id: 7,
    name: "Potato Chips",
    category: "Snacks",
    image: "https://placehold.co/240x180/fff0dc/222?text=Chips",
    weight: "82 g",
    price: 35,
    originalPrice: 50,
    discount: 30,
    brand: "Lay's",
    inStock: true,
  },
  {
    id: 8,
    name: "Choco Cookies",
    category: "Snacks",
    image: "https://placehold.co/240x180/f7e4d4/222?text=Cookies",
    weight: "120 g",
    price: 69,
    originalPrice: 90,
    discount: 23,
    brand: "Unibic",
    inStock: true,
  },
  {
    id: 9,
    name: "Masala Nachos",
    category: "Snacks",
    image: "https://placehold.co/240x180/ffe8b5/222?text=Nachos",
    weight: "150 g",
    price: 85,
    originalPrice: 100,
    discount: 15,
    brand: "Cornitos",
    inStock: true,
  },
  {
    id: 10,
    name: "Cold Coffee",
    category: "Beverages",
    image: "https://placehold.co/240x180/eed9c4/222?text=Coffee",
    weight: "240 ml",
    price: 79,
    originalPrice: 99,
    discount: 20,
    brand: "Sleepy Owl",
    inStock: true,
  },
  {
    id: 11,
    name: "Orange Juice",
    category: "Beverages",
    image: "https://placehold.co/240x180/ffe4b2/222?text=Juice",
    weight: "1 L",
    price: 119,
    originalPrice: 145,
    discount: 18,
    brand: "Real",
    inStock: true,
  },
  {
    id: 12,
    name: "Sourdough Bread",
    category: "Bakery",
    image: "https://placehold.co/240x180/f6dfc7/222?text=Bread",
    weight: "400 g",
    price: 99,
    originalPrice: 125,
    discount: 21,
    brand: "The Baker's Dozen",
    inStock: true,
  },
  {
    id: 13,
    name: "Frozen Momos",
    category: "Frozen",
    image: "https://placehold.co/240x180/e5f2ff/222?text=Momos",
    weight: "300 g",
    price: 149,
    originalPrice: 199,
    discount: 25,
    brand: "Prasuma",
    inStock: true,
  },
  {
    id: 14,
    name: "Floor Cleaner",
    category: "Cleaning",
    image: "https://placehold.co/240x180/e8fff1/222?text=Cleaner",
    weight: "1 L",
    price: 165,
    originalPrice: 210,
    discount: 21,
    brand: "Lizol",
    inStock: true,
  },
  {
    id: 15,
    name: "Herbal Shampoo",
    category: "Personal Care",
    image: "https://placehold.co/240x180/e9f1ff/222?text=Shampoo",
    weight: "340 ml",
    price: 179,
    originalPrice: 230,
    discount: 22,
    brand: "Dove",
    inStock: true,
  },
];

const banners = [
  {
    title: "Mega Grocery Rush",
    copy: "Up to 35% off fresh essentials",
    tone: "pink",
  },
  {
    title: "Snack Attack",
    copy: "Chips, cookies and sips in 8 mins",
    tone: "yellow",
  },
  {
    title: "Breakfast Sorted",
    copy: "Milk, bread, fruits and more",
    tone: "mint",
  },
];

function currency(value) {
  return `₹${value}`;
}

function App() {
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeBanner, setActiveBanner] = useState(0);
  const [filter, setFilter] = useState("Price");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveBanner((current) => (current + 1) % banners.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const cartLines = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => {
          const product = products.find((item) => item.id === Number(id));
          return product ? { ...product, qty } : null;
        })
        .filter(Boolean),
    [cart],
  );

  const totalItems = cartLines.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartLines.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = subtotal === 0 || subtotal >= 199 ? 0 : 25;
  const platformFee = subtotal > 0 ? 3 : 0;
  const total = subtotal + deliveryFee + platformFee;

  const visibleProducts = useMemo(() => {
    let items = products;
    if (activeCategory !== "All") {
      items = items.filter((item) => item.category === activeCategory);
    }
    if (searchTerm.trim()) {
      const needle = searchTerm.trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(needle) ||
          item.category.toLowerCase().includes(needle) ||
          item.brand.toLowerCase().includes(needle),
      );
    }
    if (filter === "Discount") {
      return [...items].sort((a, b) => b.discount - a.discount);
    }
    if (filter === "Brand") {
      return [...items].sort((a, b) => a.brand.localeCompare(b.brand));
    }
    return [...items].sort((a, b) => a.price - b.price);
  }, [activeCategory, filter, searchTerm]);

  const addItem = (id) => {
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
  };

  const removeItem = (id) => {
    setCart((current) => {
      const nextQty = (current[id] || 0) - 1;
      if (nextQty <= 0) {
        const next = { ...current };
        delete next[id];
        return next;
      }
      return { ...current, [id]: nextQty };
    });
  };

  const topPicks = products.filter((item) => [2, 5, 7, 10, 13].includes(item.id));
  const tenMinuteProducts = products.slice(0, 8);
  const showingResults = searchTerm.trim() || activeCategory !== "All";

  return (
    <main className="page-shell">
      <section className="phone-frame">
        <header className="app-header">
          <div className="location-row">
            <button className="location-button" type="button" aria-label="Change location">
              <MapPin size={17} />
              <span>
                <small>Delivering to</small>
                HSR Layout
              </span>
              <ChevronDown size={16} />
            </button>
            <button
              className="cart-button"
              type="button"
              aria-label="Open cart"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && <span>{totalItems}</span>}
            </button>
          </div>

          <div className="utility-row">
            <div className="timer-badge">
              <Clock3 size={15} />
              Delivery in 8 mins
            </div>
          </div>

          <label className="search-box">
            <Search size={18} />
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search for milk, bread, fruits..."
            />
          </label>
        </header>

        <nav className="category-strip" aria-label="Categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={category === activeCategory ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>

        {showingResults ? (
          <ResultsScreen
            products={visibleProducts}
            cart={cart}
            filter={filter}
            setFilter={setFilter}
            addItem={addItem}
            removeItem={removeItem}
          />
        ) : (
          <HomeScreen
            activeBanner={activeBanner}
            topPicks={topPicks}
            tenMinuteProducts={tenMinuteProducts}
            cart={cart}
            addItem={addItem}
            removeItem={removeItem}
          />
        )}

        {totalItems > 0 && (
          <button className="mini-cart" type="button" onClick={() => setCartOpen(true)}>
            <span>{totalItems} items</span>
            <strong>{currency(total)}</strong>
          </button>
        )}

        <CartDrawer
          open={cartOpen}
          cartLines={cartLines}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          platformFee={platformFee}
          total={total}
          addItem={addItem}
          removeItem={removeItem}
          onClose={() => setCartOpen(false)}
        />
      </section>
    </main>
  );
}

function HomeScreen({ activeBanner, topPicks, tenMinuteProducts, cart, addItem, removeItem }) {
  return (
    <div className="content">
      <section className={`hero-banner ${banners[activeBanner].tone}`}>
        <div>
          <p>Today only</p>
          <h1>{banners[activeBanner].title}</h1>
          <span>{banners[activeBanner].copy}</span>
        </div>
        <strong>⚡</strong>
      </section>

      <section>
        <SectionTitle title="Top Picks for You" action="See all" />
        <div className="horizontal-products">
          {topPicks.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              qty={cart[product.id] || 0}
              compact
              addItem={addItem}
              removeItem={removeItem}
            />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="10-Minute Delivery" action="Fresh now" />
        <div className="product-grid">
          {tenMinuteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              qty={cart[product.id] || 0}
              addItem={addItem}
              removeItem={removeItem}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

function ResultsScreen({ products, cart, filter, setFilter, addItem, removeItem }) {
  return (
    <div className="content results">
      <div className="results-heading">
        <div>
          <p>{products.length} items found</p>
          <h2>Category & Search</h2>
        </div>
        <SlidersHorizontal size={20} />
      </div>

      <div className="filter-row">
        {["Price", "Brand", "Discount"].map((item) => (
          <button
            key={item}
            type="button"
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            <Filter size={14} />
            {item}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            qty={cart[product.id] || 0}
            addItem={addItem}
            removeItem={removeItem}
          />
        ))}
      </div>
    </div>
  );
}

function SectionTitle({ title, action }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      <button type="button">{action}</button>
    </div>
  );
}

function ProductCard({ product, qty, addItem, removeItem, compact = false }) {
  return (
    <article className={`product-card ${compact ? "compact" : ""}`}>
      <div className="image-wrap">
        <img src={product.image} alt={product.name} />
        <span>{product.discount}% OFF</span>
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.weight}</p>
        <div className="price-row">
          <strong>{currency(product.price)}</strong>
          <del>{currency(product.originalPrice)}</del>
        </div>
      </div>
      {qty > 0 ? (
        <div className="stepper" aria-label={`Quantity for ${product.name}`}>
          <button type="button" onClick={() => removeItem(product.id)} aria-label="Remove one">
            <Minus size={15} />
          </button>
          <span>{qty}</span>
          <button type="button" onClick={() => addItem(product.id)} aria-label="Add one">
            <Plus size={15} />
          </button>
        </div>
      ) : (
        <button className="add-button" type="button" onClick={() => addItem(product.id)}>
          ADD
        </button>
      )}
    </article>
  );
}

function CartDrawer({
  open,
  cartLines,
  subtotal,
  deliveryFee,
  platformFee,
  total,
  addItem,
  removeItem,
  onClose,
}) {
  return (
    <div className={`drawer-layer ${open ? "open" : ""}`} aria-hidden={!open}>
      <button className="drawer-backdrop" type="button" onClick={onClose} aria-label="Close cart" />
      <aside className="cart-drawer">
        <div className="drawer-header">
          <div>
            <p>Arrives in 8 mins</p>
            <h2>Your Cart</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {cartLines.length === 0 ? (
          <div className="empty-cart">Your cart is waiting for groceries.</div>
        ) : (
          <>
            <div className="cart-items">
              {cartLines.map((item) => (
                <div className="cart-line" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.weight}</p>
                    <strong>{currency(item.price * item.qty)}</strong>
                  </div>
                  <div className="stepper small">
                    <button type="button" onClick={() => removeItem(item.id)} aria-label="Remove one">
                      <Minus size={13} />
                    </button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => addItem(item.id)} aria-label="Add one">
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="summary">
              <div>
                <span>Subtotal</span>
                <strong>{currency(subtotal)}</strong>
              </div>
              <div>
                <span>Delivery fee</span>
                <strong>{deliveryFee === 0 ? "FREE" : currency(deliveryFee)}</strong>
              </div>
              <div>
                <span>Platform fee</span>
                <strong>{currency(platformFee)}</strong>
              </div>
              <div className="total-row">
                <span>Total</span>
                <strong>{currency(total)}</strong>
              </div>
            </div>

            <button className="pay-button" type="button">
              Proceed to Pay
            </button>
          </>
        )}
      </aside>
    </div>
  );
}

export default App;
