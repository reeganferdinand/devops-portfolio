import { motion } from 'framer-motion'

const nodes = [
  { id: 'cloud', x: 200, y: 160, r: 38, label: 'Cloud', icon: '☁', primary: true },
  { id: 'k8s', x: 340, y: 90, r: 28, label: 'K8s', icon: '⎈', primary: false },
  { id: 'docker', x: 360, y: 230, r: 26, label: 'Docker', icon: '🐳', primary: false },
  { id: 'aws', x: 80, y: 90, r: 26, label: 'AWS', icon: '⚡', primary: false },
  { id: 'ci', x: 70, y: 240, r: 24, label: 'CI/CD', icon: '⚙', primary: false },
  { id: 'db', x: 230, y: 290, r: 22, label: 'DB', icon: '🗄', primary: false },
]

const edges = [
  ['cloud', 'k8s'],
  ['cloud', 'docker'],
  ['cloud', 'aws'],
  ['cloud', 'ci'],
  ['cloud', 'db'],
  ['k8s', 'docker'],
]

function getNode(id: string) {
  return nodes.find((n) => n.id === id)!
}

export default function CloudIllustration() {
  return (
    <div className="relative w-full max-w-[440px] aspect-square">
      {/* Outer ring */}
      <div className="absolute inset-4 rounded-full border border-[#E2E8F0] opacity-50" />
      <div className="absolute inset-12 rounded-full border border-[#E2E8F0] opacity-30" />

      <svg
        viewBox="0 0 440 380"
        className="w-full h-full"
        aria-label="Cloud infrastructure illustration"
      >
        {/* Animated connection lines */}
        {edges.map(([a, b]) => {
          const na = getNode(a)
          const nb = getNode(b)
          return (
            <motion.line
              key={`${a}-${b}`}
              x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
              stroke="#2563EB"
              strokeWidth="1"
              strokeDasharray="4 4"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: Math.random() * 1.5 }}
            />
          )
        })}

        {/* Nodes */}
        {nodes.map((node) => (
          <motion.g
            key={node.id}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 + Math.random() * 0.4 }}
          >
            {/* Pulse ring for primary node */}
            {node.primary && (
              <motion.circle
                cx={node.x} cy={node.y} r={node.r + 12}
                fill="none"
                stroke="#2563EB"
                strokeWidth="1"
                animate={{ r: [node.r + 10, node.r + 22], opacity: [0.4, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}

            {/* Node circle */}
            <motion.circle
              cx={node.x} cy={node.y} r={node.r}
              fill={node.primary ? '#2563EB' : '#FFFFFF'}
              stroke={node.primary ? '#1d4ed8' : '#E2E8F0'}
              strokeWidth={node.primary ? 0 : 1.5}
              whileHover={{ scale: 1.08 }}
              style={{ filter: node.primary ? 'drop-shadow(0 4px 12px rgba(37,99,235,0.3))' : 'drop-shadow(0 2px 6px rgba(0,0,0,0.06))' }}
            />

            {/* Icon */}
            <text
              x={node.x} y={node.y - 4}
              textAnchor="middle"
              fontSize={node.primary ? 18 : 14}
              dominantBaseline="middle"
            >
              {node.icon}
            </text>

            {/* Label */}
            <text
              x={node.x} y={node.y + node.r + 14}
              textAnchor="middle"
              fontSize="10"
              fill="#64748B"
              fontFamily="Inter, sans-serif"
              fontWeight="500"
            >
              {node.label}
            </text>
          </motion.g>
        ))}

        {/* Floating small dots */}
        {[
          { x: 290, y: 310, delay: 0 },
          { x: 140, y: 330, delay: 0.8 },
          { x: 390, y: 150, delay: 1.2 },
          { x: 30, y: 170, delay: 0.4 },
        ].map((dot, i) => (
          <motion.circle
            key={i}
            cx={dot.x} cy={dot.y} r={3}
            fill="#2563EB"
            animate={{ opacity: [0.2, 0.7, 0.2], y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: dot.delay }}
          />
        ))}

        {/* Corner badge */}
        <g transform="translate(310, 290)">
          <rect x="0" y="0" width="100" height="36" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
          <text x="50" y="13" textAnchor="middle" fontSize="8" fill="#64748B" fontFamily="Inter, sans-serif">AWS Certified</text>
          <text x="50" y="26" textAnchor="middle" fontSize="9" fill="#2563EB" fontFamily="Inter, sans-serif" fontWeight="600">CLF-C02 ✓</text>
        </g>
      </svg>
    </div>
  )
}
