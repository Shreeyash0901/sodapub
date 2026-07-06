import { useState, useCallback, useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";

function App() {
	const [wishlist, setWishlist] = useState(() => new Set());
	const [cartCount, setCartCount] = useState(0);
	const [toast, setToast] = useState(null);
	const toastTimeout = useRef(null);

	const showToast = useCallback((message) => {
		setToast(message);
		clearTimeout(toastTimeout.current);
		toastTimeout.current = setTimeout(() => setToast(null), 1800);
	}, []);

	const handleAddToCart = useCallback(
		(product) => {
			setCartCount((count) => count + 1);
			showToast(`Added "${product.name}" to cart`);
		},
		[showToast]
	);

	const handleToggleWishlist = useCallback(
		(product) => {
			setWishlist((prev) => {
				const next = new Set(prev);
				if (next.has(product.name)) {
					next.delete(product.name);
					showToast(`Removed "${product.name}" from wishlist`);
				} else {
					next.add(product.name);
					showToast(`Added "${product.name}" to wishlist`);
				}
				return next;
			});
		},
		[showToast]
	);

	return (
		<>
			<Navbar />
			<Hero />
			<ProductGrid onAddToCart={handleAddToCart} onToggleWishlist={handleToggleWishlist} wishlist={wishlist} />
			<Footer />

			{toast && (
				<div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-[#090909] text-white text-sm px-4 py-2.5 rounded-full shadow-lg z-50">
					{toast}
				</div>
			)}
		</>
	);
}

export default App;
