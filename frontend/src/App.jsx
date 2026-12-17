import { useEffect, useState } from "react";
import { ArrowRight, Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import api from "./services/api";

const categories = [
  { name: "T-Shirts", detail: "Everyday essentials", image: "/images/tshirthome.jpg" },
  { name: "Shirts", detail: "Smart and casual", image: "/images/shirthome.jpg" },
  { name: "Jeans", detail: "Denim collection", image: "/images/jeanshome.jpg" },
  { name: "Trousers", detail: "Made to move", image: "/images/trouserhome.jpg" },
  { name: "Jackets", detail: "Layer with confidence", image: "/images/jackethome.jpg" },
  { name: "Ethnic Wear", detail: "Traditional style", image: "/images/ethinichome.jpg" },
];

// Demo products - tarvatha DB nunchi vastayi
const allProducts = [
  { id: 1, name: "Red BackPrint Oversized T-Shirt", category: "T-Shirts", price: 399, originalPrice: 599, image: "/images/tshirt1.png" },
  { id: 2, name: "Balck Backprint Oversize T-Shirt", category: "T-Shirts", price: 399, originalPrice: 599, image: "/images/tshirt3.png" },
  { id: 3, name: "Merun Checks Shirt", category: "Shirts", price: 499, originalPrice: 699, image: "/images/shirt1.png" },
  { id: 4, name: "Red Checks Shirt", category: "Shirts", price: 499, originalPrice: 699, image: "/images/shirt2.png" },
  { id: 5, name: "Slim Fit Blue Jeans", category: "Jeans", price: 799, originalPrice: 1199, image: "/images/jeans2.png" },
  { id: 6, name: "Black Slim Fit Jeans", category: "Jeans", price: 899, originalPrice: 1199, image: "/images/jeans1.png" },
  { id: 7, name: "Green Formal Trousers", category: "Trousers", price: 699, originalPrice: 999, image: "/images/trouser2.png" },
  { id: 8, name: "Grey Formal Trousers", category: "Trousers", price: 699, originalPrice: 999, image: "/images/trouser1.png" },
  { id: 9, name: "Denim Jacket", category: "Jackets", price: 599, originalPrice: 899, image: "/images/jacket1.jpeg" },
  { id: 10, name: "Bomber Jacket", category: "Jackets", price: 599, originalPrice: 899, image: "/images/jacket2.jfif" },
  { id: 11, name: "Kurta Set", category: "Ethnic Wear", price: 1299, originalPrice: 1999, image: "/images/ethinic1.jpg" },
  { id: 12, name: "Sherwani", category: "Ethnic Wear", price: 999, originalPrice: 1699, image: "/images/ethinic2.webp" },
];

export default function App() {
  const [backendStatus, setBackendStatus] = useState("Checking API…");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    let active = true;
    api.get("/health")
      .then(() => active && setBackendStatus("API connected"))
      .catch(() => active && setBackendStatus("API unavailable"));
    return () => { active = false; };
  }, []);

  const filteredProducts = selectedCategory
    ? allProducts.filter((p) => p.category === selectedCategory)
    : [];

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <div className="bg-neutral-950 px-4 py-2 text-center text-xs tracking-wide text-white">
        WELCOME TO KINGSYRE FASHIONS — STYLE THAT DEFINES YOU
      </div>

      <header className="relative z-10 border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 md:px-8">
          <button className="rounded p-2 md:hidden" aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}>
            <Menu size={22} />
          </button>
          <a href="#" className="whitespace-nowrap text-lg font-black tracking-[0.16em] md:text-2xl">
            KINGSYRE <span className="font-light">FASHIONS</span>
          </a>
          <nav className="hidden items-center gap-8 text-xs font-bold tracking-widest md:flex">
            <a className="hover:text-neutral-500" href="#">HOME</a>
            <a className="hover:text-neutral-500" href="#collections">COLLECTIONS</a>
            <a className="hover:text-neutral-500" href="#about">ABOUT</a>
            <a className="hover:text-neutral-500" href="#contact">CONTACT</a>
          </nav>
          <div className="flex items-center gap-3 md:gap-5">
            <button aria-label="Search" className="icon-button"><Search size={19} /></button>
            <button aria-label="Account" className="icon-button hidden sm:block"><UserRound size={19} /></button>
            <button aria-label="Wishlist" className="icon-button hidden sm:block"><Heart size={19} /></button>
            <button aria-label="Shopping bag" className="icon-button"><ShoppingBag size={19} /></button>
          </div>
        </div>
        {menuOpen && (
          <nav className="grid gap-4 border-t px-6 py-5 text-sm font-semibold md:hidden">
            <a href="#" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
        )}
      </header>

      <main>
        <section className="relative flex min-h-[530px] items-center overflow-hidden md:min-h-[650px]">
          <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover">
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative mx-auto w-full max-w-7xl px-6 py-24 md:px-8">
            <div className="max-w-2xl text-white">
              <p className="mb-6 text-xs font-semibold tracking-[0.35em] text-neutral-300">
                THE NEW MEN'S COLLECTION
              </p>
              <h1 className="text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl md:text-8xl">
                STYLE THAT<br />DEFINES YOU.
              </h1>
              <p className="mt-7 max-w-lg text-base leading-7 text-neutral-300 md:text-lg">
                Discover modern men's fashion made for your everyday confidence.
                Find the pieces that express your style.
              </p>
              <a href="#collections"
                className="mt-9 inline-flex items-center gap-3 bg-white px-7 py-4 text-xs font-black tracking-widest text-black transition hover:bg-neutral-200">
                EXPLORE COLLECTIONS <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section id="collections" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold tracking-[0.3em] text-neutral-500">FIND YOUR LOOK</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">SHOP BY CATEGORY</h2>
            <p className="mt-3 text-sm text-neutral-500">Explore the KINGSYRE FASHIONS collection. Category meeda click chey.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {categories.map((category, index) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`category-tile group overflow-hidden border text-left transition ${selectedCategory === category.name
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-200 hover:border-neutral-950"
                  }`}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-40 w-full object-cover md:h-56"
                />
                <div className="flex min-h-24 flex-col justify-end p-5 md:p-8">
                  <span className="mb-2 text-xs text-neutral-500">0{index + 1}</span>
                  <h3 className="text-lg font-black md:text-2xl">{category.name}</h3>
                  <p className="mt-1 text-xs text-neutral-500">{category.detail}</p>
                </div>
              </button>
            ))}
          </div>

          {/* PRODUCTS SECTION - Category click cheste ikkada vastundi */}
          {selectedCategory && (
            <div id="products" className="mt-16">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.3em] text-neutral-500">SHOWING</p>
                  <h3 className="mt-2 text-2xl font-black md:text-3xl">{selectedCategory}</h3>
                </div>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="flex items-center gap-2 border px-4 py-2 text-xs font-bold tracking-widest hover:bg-neutral-950 hover:text-white"
                >
                  <X size={14} /> CLOSE
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="border border-neutral-200 p-4 hover:border-neutral-950">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-40 w-full object-cover bg-neutral-100 md:h-64"
                    />
                    <h4 className="mt-4 font-bold">{product.name}</h4>
                    <p className="mt-1 text-xs text-neutral-500">{product.category}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="font-black">₹{product.price}</span>
                      <span className="text-sm text-neutral-400 line-through">₹{product.originalPrice}</span>
                      <span className="text-xs font-bold text-green-600">
                        {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                      </span>
                    </div>
                    <button className="mt-3 w-full bg-neutral-950 py-2 text-xs font-bold tracking-widest text-white hover:bg-neutral-800">
                      ADD TO CART
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section id="about" className="bg-neutral-100 px-6 py-20 text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-neutral-500">OUR BRAND</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight">KINGSYRE FASHIONS</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-neutral-600 md:text-base">
            Fashion is more than clothing. It is an expression of confidence,
            individuality and personality. Discover your next look with KINGSYRE FASHIONS.
          </p>
        </section>
      </main>

      <footer id="contact" className="bg-neutral-950 px-6 py-12 text-center text-white">
        <p className="text-xl font-black tracking-[0.2em]">KINGSYRE FASHIONS</p>
        <p className="mt-3 text-sm text-neutral-400">Style That Defines You.</p>
        <p className="mt-3 text-sm text-neutral-300">Owner: Sai / Naveen</p>

        <div className="mt-5 space-y-2 text-sm text-neutral-300">
          <p>
            📞{" "}
            <a href="tel:+917901291511" className="underline hover:text-white">79012 91511</a>
            {" / "}
            <a href="tel:+918978818415" className="underline hover:text-white">89788 18415</a>
          </p>
          <p>
            📧{" "}
            <a href="mailto:orders.kingsyrefashions@gmail.com" className="underline hover:text-white">
              orders.kingsyrefashions@gmail.com
            </a>
          </p>
          <p>
            📸{" "}
            <a href="https://www.instagram.com/kingsyre._fashions" target="_blank" rel="noreferrer" className="underline hover:text-white">
              @kingsyre._fashions
            </a>
          </p>
          <p>
            📍{" "}
            <a href="https://maps.app.goo.gl/MCRdCq2SSD2CKiUr5" target="_blank" rel="noreferrer" className="underline hover:text-white">
              View Shop Location on Google Maps →
            </a>
          </p>
        </div>

        <p className="mt-6 text-xs text-neutral-500">
          © {new Date().getFullYear()} KINGSYRE FASHIONS. All rights reserved.
        </p>
        <p className="mt-3 text-xs text-neutral-400" role="status">
          Development status: {backendStatus}
        </p>
      </footer>
    </div>
  );
}