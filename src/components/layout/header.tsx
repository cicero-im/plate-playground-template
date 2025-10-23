import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { updateAdaptiveText } from "@/lib/adaptive-text";

interface HeaderProps {
	onLogoClick: () => void;
}

export default function Header({ onLogoClick }: HeaderProps) {
	const logoRef = useRef<HTMLButtonElement>(null);

	// Add adaptive text background effect - same approach for all header elements
	useEffect(() => {
		// Function to analyze background and apply appropriate styling
		function updateTextContrast() {
			updateAdaptiveText([logoRef.current]);
		}

		// Run initially and on scroll/resize events
		updateTextContrast();
		window.addEventListener("scroll", updateTextContrast);
		window.addEventListener("resize", updateTextContrast);

		// Set up mutation observer to detect DOM changes that might affect positioning
		const observer = new MutationObserver(updateTextContrast);
		observer.observe(document.body, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ["class", "style"],
		});

		return () => {
			window.removeEventListener("scroll", updateTextContrast);
			window.removeEventListener("resize", updateTextContrast);
			observer.disconnect();
		};
	}, []);

	return (
		<motion.header
			className="fixed top-8 left-10 z-50"
			initial={{ opacity: 0, y: -20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, delay: 0.2 }}
		>
			<button
				ref={logoRef}
				onClick={onLogoClick}
				className="adaptive-text font-black text-xl tracking-tight focus:outline-none hover:text-primary transition-colors duration-300"
				style={{
					transition: "background-color 0.2s ease, color 0.2s ease, padding 0s",
				}}
			>
				CICERO
			</button>
		</motion.header>
	);
}
