import { motion, useScroll, useTransform } from "motion/react";
import { Mail, FileText, Settings, Download, Sheet, Bell } from "lucide-react";
import { useRef } from "react";

const icons = [
  { Icon: Mail, color: "#60a5fa" },
  { Icon: FileText, color: "#f472b6" },
  { Icon: Settings, color: "#34d399" },
  { Icon: Download, color: "#fbbf24" },
  { Icon: Sheet, color: "#a78bfa" },
  { Icon: Bell, color: "#fb7185" },
];

export function ScrollAnimatedIcons() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {icons.map((item, index) => {
        const { Icon, color } = item;
        
        // Create helix motion - circular path with vertical progression
        const baseAngle = index * (360 / icons.length);
        const angle = useTransform(
          scrollYProgress,
          [0, 1],
          [baseAngle, baseAngle + 1440] // 4 full rotations
        );
        
        // Fixed radius for the helix
        const radius = 250;
        
        // Vertical movement along the helix axis
        const verticalProgress = useTransform(
          scrollYProgress,
          [0, 1],
          [-200, window.innerHeight + 200]
        );
        
        // Simulate depth with cos - icons appear closer/farther
        const depth = useTransform(angle, (a) => {
          return Math.cos((a * Math.PI) / 180);
        });
        
        const x = useTransform(() => {
          const a = (angle.get() * Math.PI) / 180;
          return Math.cos(a) * radius + window.innerWidth / 2 - 24;
        });
        
        const y = useTransform(() => {
          const offset = (index / icons.length) * 300; // Stagger initial positions
          return verticalProgress.get() + offset;
        });
        
        const rotate = useTransform(scrollYProgress, [0, 1], [0, 1440]);
        
        // Scale based on depth - larger when in front (cos > 0), smaller when behind
        const scale = useTransform(
          depth,
          [-1, 1],
          [0.6, 1.4]
        );
        
        const opacity = useTransform(
          depth,
          [-1, 0, 1],
          [0.3, 0.7, 1]
        );
        
        // Z-index simulation - items in front appear above items behind
        const zIndex = useTransform(depth, (d) => Math.round((d + 1) * 50));

        return (
          <motion.div
            key={index}
            style={{
              x,
              y,
              rotate,
              scale,
              opacity,
              zIndex,
              position: "absolute",
            }}
            className="relative"
          >
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 blur-xl"
              style={{
                backgroundColor: color,
                opacity: 0.5,
              }}
            />
            
            {/* Icon */}
            <Icon
              size={72}
              color={color}
              strokeWidth={1.5}
              className="relative drop-shadow-2xl"
            />
          </motion.div>
        );
      })}
    </div>
  );
}