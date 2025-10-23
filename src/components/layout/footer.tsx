import { motion } from "framer-motion";

export default function Footer() {
	return (
		<motion.footer
			className="w-full p-6 text-white text-sm mt-auto"
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6 }}
			viewport={{ once: true }}
		>
			<div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
				<div className="mb-4 md:mb-0 font-black text-xl tracking-tight">
					CICERO
				</div>
				<div className="flex flex-wrap justify-center space-x-6 text-sm">
					<a href="#" className="hover:underline">
						About
					</a>
					<a href="#" className="hover:underline">
						Features
					</a>
					<a href="#" className="hover:underline">
						Pricing
					</a>
					<a href="mailto:contact@cicero.im" className="hover:underline">
						Contact
					</a>
					<a href="/legal/privacy" className="hover:underline">
						Privacy
					</a>
					<a href="/legal" className="hover:underline">
						Legal
					</a>
					<a href="/blog" className="hover:underline">
						Blog
					</a>
					<a href="/templates" className="hover:underline">
						Templates
					</a>
					<a href="/review" className="hover:underline">
						Review
					</a>
				</div>
				<div className="mt-4 md:mt-0 opacity-70">
					© {new Date().getFullYear()} CICERO. All rights reserved.
				</div>
			</div>
		</motion.footer>
	);
}
