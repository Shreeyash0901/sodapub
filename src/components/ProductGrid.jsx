import products from "../data/products";
import ProductCard from "./ProductCard";
import ArrowPillButton from "./ArrowPillButton";

export default function ProductGrid({ onAddToCart, onToggleWishlist, wishlist }) {
	return (
		<main id="collection" className="max-w-5xl mx-auto mt-20 overflow-hidden sm:px-9.5">
			<div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-10">
				<h1 className="font-anton text-5xl/14 md:text-6xl/18 flex-1">
					EXPLORE THE <br className="hidden md:inline" />
					COLLECTION
				</h1>
				<div className="flex-1 space-y-4">
					<p>Limited edition mugs designed for everyday carry and modern travel. Only 2,000 units worldwide.</p>
					<ArrowPillButton href="#collection" label="Explore Collection" padding="py-1.25 pl-1.25 pr-3.5" bordered />
				</div>
			</div>

			<ul role="list" className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 md:grid-cols-3 mt-10">
				{products.map((product) => (
					<ProductCard
						key={product.name}
						product={product}
						onAddToCart={onAddToCart}
						onToggleWishlist={onToggleWishlist}
						isWishlisted={wishlist.has(product.name)}
					/>
				))}
			</ul>
		</main>
	);
}
