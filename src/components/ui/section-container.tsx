import { motion } from "framer-motion";
import { forwardRef, type ReactNode } from "react";

interface SectionContainerProps {
	id: string;
	children: ReactNode;
	bgColor?: string;
	className?: string;
}

const SectionContainer = forwardRef<HTMLElement, SectionContainerProps>(
	({ id, children, bgColor = "bg-white", className = "" }, ref) => {
		const containerVariants = {
			hidden: { opacity: 0 },
			visible: {
				opacity: 1,
				transition: {
					duration: 0.6,
					when: "beforeChildren",
					staggerChildren: 0.1,
				},
			},
		};

		return (
			<motion.section
				id={id}
				ref={ref}
				className={`min-h-screen flex flex-col justify-center items-center relative overflow-hidden ${bgColor} ${className}`}
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, amount: 0.2 }}
				variants={containerVariants}
			>
				{children}
			</motion.section>
		);
	},
);

SectionContainer.displayName = "SectionContainer";

export default SectionContainer;
