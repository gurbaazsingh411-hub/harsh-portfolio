import { motion } from "framer-motion";

const WaveformBackground = () => {
  // Generate waveform path
  const generateWaveform = (offset: number = 0) => {
    let path = `M ${offset} 50`;
    const points = 100;
    const width = 2000;
    
    for (let i = 0; i <= points; i++) {
      const x = offset + (i / points) * width;
      const y = 50 + Math.sin((i / points) * Math.PI * 8) * 20 + 
                Math.sin((i / points) * Math.PI * 3) * 15;
      path += ` L ${x} ${y}`;
    }
    return path;
  };

  return (
    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
      <svg
        className="absolute w-[200%] h-full animate-waveform"
        viewBox="0 0 2000 100"
        preserveAspectRatio="none"
      >
        {/* Main signal trace */}
        <motion.path
          d={generateWaveform(0)}
          fill="none"
          stroke="hsl(var(--trace))"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
        />
        <motion.path
          d={generateWaveform(1000)}
          fill="none"
          stroke="hsl(var(--trace))"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
        />
      </svg>
      
      {/* Digital clock signal */}
      <svg
        className="absolute top-1/3 w-[200%] h-20 animate-waveform"
        style={{ animationDuration: '15s' }}
        viewBox="0 0 2000 40"
        preserveAspectRatio="none"
      >
        <path
          d="M0 30 L50 30 L50 10 L150 10 L150 30 L250 30 L250 10 L300 10 L300 30 L400 30 L400 10 L500 10 L500 30 L600 30 L600 10 L700 10 L700 30 L800 30 L800 10 L900 10 L900 30 L1000 30 L1000 10 L1100 10 L1100 30 L1200 30 L1200 10 L1300 10 L1300 30 L1400 30 L1400 10 L1500 10 L1500 30 L1600 30 L1600 10 L1700 10 L1700 30 L1800 30 L1800 10 L1900 10 L1900 30 L2000 30"
          fill="none"
          stroke="hsl(var(--accent))"
          strokeWidth="1.5"
          opacity="0.5"
        />
      </svg>
      
      {/* Subtle grid dots */}
      <div className="absolute inset-0" style={{
        backgroundImage: `radial-gradient(circle at center, hsl(var(--trace-dim)) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />
    </div>
  );
};

export default WaveformBackground;
