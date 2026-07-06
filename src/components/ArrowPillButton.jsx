export default function ArrowPillButton({
	href = "#",
	label = "Explore Collection",
	className = "",
	padding = "py-1.5 pl-1.5 pr-4",
	bordered = false,
}) {
	return (
		<a
			href={href}
			className={`inline-flex items-center gap-2 bg-[#F1BF0A] rounded-full ${padding} text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 hover:after:w-full after:transition-[width] after:duration-1600 after:ease-[linear(0,0.029_0.8%,0.13_1.8%,0.908_7.2%,1.051_9.1%,1.112_11.2%,1.116_12.2%,1.106_13.4%,1.007_19.5%,0.987_23.1%,1.001_35%,1)] overflow-hidden hover:after:h-full hover:after:left-0 ${
				bordered ? "border border-[#F1BF0A]" : ""
			} ${className}`}
		>
			<div className="rounded-full p-1.5 relative z-10">
				<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
					<path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
				</svg>
			</div>
			<span className="relative z-10">{label}</span>
		</a>
	);
}
