
import {
  ASSISTANT_STATE_LABELS,
  ASSISTANT_STATES,
} from './assistantStates.js';

function EeraOrb({
  assistantName = 'Eera',
  assistantState = ASSISTANT_STATES.IDLE,
  isOpen,
  onClick,
}) {
  const stateLabel =
    ASSISTANT_STATE_LABELS[assistantState] || 'Idle';

  const accessibleState =
    assistantState === ASSISTANT_STATES.ERROR
      ? 'in an error state'
      : stateLabel.toLowerCase();

  return (
    <>
      <style>{`
        .eera-orb {
          --orb-color: 167, 139, 250;

          position: relative;
          width: 72px;
          height: 72px;
          padding: 0;
          border: 1px solid rgba(255,255,255,0.22);
          border-radius: 50%;
          display: grid;
          place-items: center;
          cursor: pointer;
          isolation: isolate;
          background:
            radial-gradient(circle at 35% 25%,
              rgba(255,255,255,0.2),
              transparent 35%),
            linear-gradient(145deg,
              #292044,
              #111027 65%,
              #080817);
          box-shadow:
            0 0 15px rgba(var(--orb-color),0.25),
            0 0 40px rgba(var(--orb-color),0.18),
            inset 0 0 15px rgba(255,255,255,0.08);
          transition:
            transform 0.35s cubic-bezier(.2,.8,.2,1),
            box-shadow 0.35s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .eera-orb:hover {
          transform: scale(1.1);
          box-shadow:
            0 0 25px rgba(var(--orb-color),0.5),
            0 0 65px rgba(var(--orb-color),0.25),
            inset 0 0 20px rgba(255,255,255,0.12);
        }

        .eera-orb:active {
          transform: scale(0.94);
        }

        .eera-orb:focus-visible {
          outline: 2px solid #c4b5fd;
          outline-offset: 5px;
        }

        .eera-orb__aura {
          position: absolute;
          inset: -12px;
          border-radius: 50%;
          z-index: -2;
          background: radial-gradient(
            circle,
            rgba(var(--orb-color),0.3),
            transparent 70%
          );
          filter: blur(9px);
          animation: eeraAura 3s ease-in-out infinite;
        }

        .eera-orb__waves {
          position: absolute;
          inset: -5px;
          border-radius: 50%;
          pointer-events: none;
        }

        .eera-orb__waves span {
          position: absolute;
          inset: 0;
          border: 1px solid rgba(var(--orb-color),0.65);
          border-radius: 50%;
          animation: eeraWave 3s ease-out infinite;
        }

        .eera-orb__waves span:nth-child(2) {
          animation-delay: 1.5s;
        }

        .eera-orb__core {
          position: relative;
          width: 49px;
          height: 49px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          overflow: hidden;
          color: white;
          background: linear-gradient(
            145deg,
            #d8b4fe 0%,
            #8b5cf6 42%,
            #4f46e5 100%
          );
          box-shadow:
            inset 0 2px 5px rgba(255,255,255,0.55),
            inset 0 -5px 10px rgba(40,20,100,0.35),
            0 0 22px rgba(var(--orb-color),0.55);
          animation: eeraFloat 4s ease-in-out infinite;
        }

        .eera-orb__core::before {
          content: '';
          position: absolute;
          inset: 4px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.22);
        }

        .eera-orb__core svg {
          position: relative;
          z-index: 2;
          width: 29px;
          height: 29px;
          filter: drop-shadow(0 0 5px rgba(255,255,255,0.7));
          animation: eeraSpark 6s linear infinite;
        }

        .eera-orb__status {
          position: absolute;
          width: 10px;
          height: 10px;
          right: 3px;
          bottom: 4px;
          z-index: 4;
          border-radius: 50%;
          background: #4ade80;
          border: 2px solid #17132b;
          box-shadow: 0 0 8px rgba(74,222,128,0.8);
        }

        /* Listening */

        .eera-orb--listening {
          --orb-color: 34, 211, 238;
        }

        .eera-orb--listening .eera-orb__core {
          background: linear-gradient(145deg,#67e8f9,#0891b2,#4338ca);
        }

        .eera-orb--listening .eera-orb__waves span {
          animation-duration: 1.3s;
        }

        /* Thinking */

        .eera-orb--thinking .eera-orb__core {
          animation: eeraThinking 1.2s ease-in-out infinite;
        }

        .eera-orb--thinking .eera-orb__waves span {
          animation-duration: 1.5s;
        }

        /* Speaking */

        .eera-orb--speaking .eera-orb__aura {
          animation-duration: 1s;
        }

        .eera-orb--speaking .eera-orb__waves span {
          animation-duration: 0.9s;
        }

        /* Error */

        .eera-orb--error {
          --orb-color: 248, 113, 113;
        }

        .eera-orb--error .eera-orb__core {
          background: linear-gradient(145deg,#fda4af,#e11d48,#881337);
        }

        .eera-orb--error .eera-orb__status {
          background: #ef4444;
          box-shadow: 0 0 8px #ef4444;
        }

        @keyframes eeraAura {
          0%, 100% { opacity: 0.55; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.12); }
        }

        @keyframes eeraWave {
          0% { transform: scale(0.9); opacity: 0.65; }
          100% { transform: scale(1.65); opacity: 0; }
        }

        @keyframes eeraFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }

        @keyframes eeraSpark {
          0%, 90%, 100% { transform: rotate(0deg); }
          95% { transform: rotate(45deg); }
        }

        @keyframes eeraThinking {
          0%, 100% { transform: scale(0.94) rotate(-8deg); }
          50% { transform: scale(1.08) rotate(8deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .eera-orb,
          .eera-orb *,
          .eera-orb__aura {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <button
        type="button"
        className={`eera-orb eera-orb--${assistantState}`}
        data-state={assistantState}
        aria-label={`${assistantName} is ${accessibleState}. ${
          isOpen ? 'Close' : 'Open'
        } ${assistantName} assistant.`}
        aria-expanded={isOpen}
        aria-controls="eera-assistant-panel"
        onClick={onClick}
      >
        <span className="eera-orb__aura" aria-hidden="true" />

        <span className="eera-orb__waves" aria-hidden="true">
          <span />
          <span />
        </span>

        <span className="eera-orb__core" aria-hidden="true">
          <svg viewBox="0 0 32 32" focusable="false">
            <path
              d="M16 5.5 18.7 13l7.8 3-7.8 3L16 26.5 13.3 19l-7.8-3 7.8-3L16 5.5Z"
              fill="currentColor"
            />
            <circle cx="24.5" cy="8" r="1.5" fill="currentColor" />
          </svg>
        </span>

        <span className="eera-orb__status" aria-hidden="true" />
      </button>
    </>
  );
}

export default EeraOrb;
