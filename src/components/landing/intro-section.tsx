import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import SectionContainer from "../ui/section-container";

interface IntroSectionProps {
	registerRef: (ref: HTMLElement | null) => void;
}

export default function IntroSection({ registerRef }: IntroSectionProps) {
	const sectionRef = useRef<HTMLElement>(null);

	useEffect(() => {
		registerRef(sectionRef.current);
	}, [registerRef]);

	const textVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.8 },
		},
	};

	return (
		<SectionContainer id="intro" ref={sectionRef} bgColor="bg-white">
			{/* Geometric elements */}
			<div className="geometric-circle" />
			<motion.div
				className="geometric-line w-[30vw] top-[30%]"
				initial={{ scaleX: 0 }}
				whileInView={{ scaleX: 1 }}
				transition={{ duration: 0.8, delay: 0.3 }}
				style={{ transform: "rotate(15deg)" }}
				viewport={{ once: true }}
			/>
			<motion.div
				className="geometric-line w-[40vw] top-[45%]"
				initial={{ scaleX: 0 }}
				whileInView={{ scaleX: 1 }}
				transition={{ duration: 0.8, delay: 0.5 }}
				style={{ transform: "rotate(-5deg)" }}
				viewport={{ once: true }}
			/>
			<motion.div
				className="geometric-line w-[25vw] top-[60%]"
				initial={{ scaleX: 0 }}
				whileInView={{ scaleX: 1 }}
				transition={{ duration: 0.8, delay: 0.7 }}
				style={{ transform: "rotate(30deg)" }}
				viewport={{ once: true }}
			/>

			<motion.h1
				className="headline max-w-4xl z-10 mb-6"
				variants={textVariants}
			>
				<div className="word-switch">
					<span>CONTRACTS</span>
					<span>BRIEFS</span>
				</div>{" "}
				FROM THE FUTURE
			</motion.h1>

			<motion.div
				className="h-[2px] w-40 bg-primary mb-10"
				initial={{ width: 0 }}
				whileInView={{ width: "10rem" }}
				transition={{ duration: 0.8, delay: 0.4 }}
				viewport={{ once: true }}
			/>

			<motion.p className="text-sm opacity-70 max-w-md" variants={textVariants}>
				Powerful contract management with intelligent automation for modern
				businesses.
			</motion.p>
		</SectionContainer>
	);
}
