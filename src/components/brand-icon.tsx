const BrandIcon = () => (
  <>
    <style>{`
      @keyframes mkGradFlow {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }

      @keyframes mkStopPrimary {
        0%, 100% { stop-color: #a293ff; }
        50% { stop-color: #00f0ff; }
      }

      @keyframes mkStopSecondary {
        0%, 100% { stop-color: #00f0ff; }
        50% { stop-color: #a293ff; }
      }

      @keyframes mkSpinCW {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }

      @keyframes mkSpinCCW {
        from { transform: rotate(360deg); }
        to { transform: rotate(0deg); }
      }

      .mk-stop-1 {
        animation: mkStopPrimary 2.8s ease-in-out infinite;
      }

      .mk-stop-2 {
        animation: mkStopSecondary 2.8s ease-in-out infinite;
      }

      .mk-orbit-cw {
        transform-origin: 26px 26px;
        animation: mkSpinCW 5s linear infinite;
      }

      .mk-orbit-ccw {
        transform-origin: 26px 26px;
        animation: mkSpinCCW 7s linear infinite;
      }

      .mk-grad-text {
        background: linear-gradient(90deg, #a293ff, #00f0ff, #a293ff, #00f0ff);
        background-size: 300% auto;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: mkGradFlow 3s linear infinite;
      }

      .mk-brand:hover .mk-orbit-cw,
      .mk-brand:hover .mk-orbit-ccw {
        animation-duration: 2.2s;
      }
    `}</style>

    <div className="mk-brand flex items-center gap-2.5 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 52 52"
        fill="none"
        className="w-10 h-10 lg:w-12 lg:h-12 shrink-0"
      >
        <title>Mr. Khan Logo</title>
        <defs>
          <linearGradient
            id="mk-orbit-gradient"
            x1="4"
            y1="4"
            x2="48"
            y2="48"
            gradientUnits="userSpaceOnUse"
          >
            <stop className="mk-stop-1" stopColor="#a293ff" />
            <stop offset="1" className="mk-stop-2" stopColor="#00f0ff" />
          </linearGradient>
        </defs>
        <circle
          className="mk-orbit-cw"
          cx="26"
          cy="26"
          r="22"
          stroke="url(#mk-orbit-gradient)"
          strokeWidth="2.5"
          strokeDasharray="48 22 14 22"
          strokeLinecap="round"
        />
        <circle
          className="mk-orbit-ccw"
          cx="26"
          cy="26"
          r="16.5"
          stroke="url(#mk-orbit-gradient)"
          strokeWidth="1.8"
          strokeDasharray="28 18"
          strokeLinecap="round"
          opacity="0.7"
        />
        <text
          x="26"
          y="30.5"
          textAnchor="middle"
          fontSize="13"
          fontWeight="900"
          className="font-montserrat fill-[#171717] dark:fill-white transition-colors duration-200"
        >
          MK
        </text>
      </svg>

      <div className="flex flex-col">
        <span className="font-montserrat font-black text-lg lg:text-xl tracking-tight leading-none text-accent">
          Mr. <span className="mk-grad-text">Khan</span>
        </span>
        <span className="text-accent2 font-bold text-[10px] lg:text-[11px] tracking-[0.2em] uppercase mt-1 leading-none">
          Developer
        </span>
      </div>
    </div>
  </>
);

export default BrandIcon;
