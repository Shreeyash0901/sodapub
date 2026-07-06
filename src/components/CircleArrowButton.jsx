export default function CircleArrowButton({ direction = "right", size = "default", onClick, ariaLabel }) {
	const isLeft = direction === "left";
	const path = isLeft ? "M6.75 15.75 3 12m0 0 3.75-3.75M3 12h18" : "M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3";

	const afterSize = size === "small" ? "after:w-8 after:h-8 sm:after:h-5.5 sm:after:w-5.5" : "after:h-9 after:w-9";
	const afterLeft = size === "small" ? "after:left-1.25" : "after:left-1.5";
	const padding = size === "small" ? "p-1.25" : "p-1.5";
	const iconPadding = size === "small" ? "p-1.5 sm:p-1" : "p-1.5";
	const iconSize = size === "small" ? "size-5 sm:size-3.5" : "size-6";
	const border = size === "small" ? "border border-[#F1BF0A]" : "";

	return (
		<button
			type="button"
			aria-label={ariaLabel}
			onClick={onClick}
			className={`flex items-center bg-[#F1BF0A] rounded-full ${padding} text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 ${afterLeft} after:rounded-full after:bg-white ${afterSize} after:transition-[width,left] after:duration-2000 after:ease-[linear(0,0.014_0.4%,0.054_0.8%,0.228_1.7%,1.141_4.6%,1.402_5.6%,1.565_6.6%,1.599_7%,1.617_7.5%,1.611_7.9%,1.58_8.4%,1.47_9.3%,0.924_12.1%,0.747_13.2%,0.655_14.1%,0.633_14.5%,0.62_15%,0.622_15.4%,0.639_15.9%,0.705_16.8%,1.052_19.7%,1.159_20.8%,1.214_21.7%,1.235_22.6%,1.221_23.5%,1.18_24.4%,0.972_27.2%,0.905_28.3%,0.869_29.2%,0.855_30.1%,0.862_31%,0.887_31.9%,1.06_35.9%,1.081_36.8%,1.089_37.7%,1.084_38.6%,1.069_39.5%,0.964_43.4%,0.945_45.2%,0.954_46.8%,1.019_50.7%,1.034_52.7%,1.029_54.3%,0.989_58.2%,0.979_60.3%,1.013_67.8%,0.992_75.3%,1.005_82.7%,0.997_90.4%,1)] overflow-hidden hover:after:size-full hover:after:left-0 cursor-pointer ${border}`}
		>
			<span className={`rounded-full ${iconPadding} relative z-10`}>
				<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={iconSize}>
					<path strokeLinecap="round" strokeLinejoin="round" d={path} />
				</svg>
			</span>
		</button>
	);
}
