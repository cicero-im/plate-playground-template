import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import Footer from "../footer";
import SectionContainer from "../ui/section-container";

interface AssistantSectionProps {
	registerRef: (ref: HTMLElement | null) => void;
}

export default function AssistantSection({
	registerRef,
}: AssistantSectionProps) {
	const sectionRef = useRef<HTMLElement>(null);

	useEffect(() => {
		registerRef(sectionRef.current);
	}, [registerRef]);

	const radiatingLines = [
		{ rotate: "rotate-0" },
		{ rotate: "rotate-45" },
		{ rotate: "rotate-90" },
		{ rotate: "rotate-[135deg]" },
	];

	return (
		<SectionContainer
			id="assistant"
			ref={sectionRef}
			bgColor="bg-primary"
			className="text-white flex flex-col items-center"
		>
			<motion.div
				className="w-24 h-24 rounded-full bg-white opacity-80 pulse mb-12"
				initial={{ scale: 0 }}
				whileInView={{ scale: 1 }}
				transition={{
					type: "spring",
					stiffness: 100,
					damping: 10,
					delay: 0.3,
				}}
				viewport={{ once: true }}
			/>

			{/* Radiating lines */}
			<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
				{radiatingLines.map((line, index) => (
					<motion.div
						key={index}
						className={`w-[300px] h-[1px] bg-white opacity-30 transform ${line.rotate}`}
						initial={{ scaleX: 0, opacity: 0 }}
						whileInView={{ scaleX: 1, opacity: 0.3 }}
						transition={{ duration: 0.7, delay: 0.2 + index * 0.1 }}
						viewport={{ once: true }}
					/>
				))}
			</div>

			<motion.h2
				className="headline text-center max-w-5xl mx-auto"
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.7, delay: 0.4 }}
				viewport={{ once: true }}
			>
				PERSONAL ASSISTANT
			</motion.h2>

			<motion.p
				className="subheadline text-center mt-4 opacity-90"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 0.9, y: 0 }}
				transition={{ duration: 0.7, delay: 0.6 }}
				viewport={{ once: true }}
			>
				Your legal companion
			</motion.p>

			<motion.p
				className="text-sm opacity-80 max-w-xs text-center mt-8 mb-12"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 0.8, y: 0 }}
				transition={{ duration: 0.7, delay: 0.8 }}
				viewport={{ once: true }}
			>
				Let our AI-powered assistant guide you through complex legal processes
				with ease.
			</motion.p>

			<motion.a
				href="#"
				className="bg-black text-white font-bold text-xl px-10 py-5 hover:bg-opacity-90 transition-all duration-300"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				whileHover={{ scale: 1.05 }}
				whileTap={{ scale: 0.98 }}
				transition={{ duration: 0.5, delay: 1 }}
				viewport={{ once: true }}
			>
				START CREATING
			</motion.a>

			<Footer />
		</SectionContainer>
	);
}
