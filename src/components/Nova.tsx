"use client";

import { useState } from "react";

interface NovaProps {
  size?: "sm" | "md" | "lg" | "xl";
  message?: string;
  className?: string;
  animate?: boolean;
}

/**
 * Nova's face as SVG - matches the real Nova illustration:
 * Black & white Havanese-type puppy with fluffy fur,
 * big round brown eyes, black ears/eye patches, white muzzle,
 * gold "NOVA" medallion
 */
function NovaFaceSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Warm background circle */}
      <circle cx="60" cy="60" r="58" fill="url(#novaBg2)" />

      {/* Fluffy fur outline - multiple soft bumps to create fluffy silhouette */}
      <path d="M28 65 Q22 50 28 38 Q32 28 40 26 Q44 22 50 24 Q55 18 60 20 Q65 18 70 24 Q76 22 80 26 Q88 28 92 38 Q98 50 92 65 Q94 78 88 85 Q78 95 60 96 Q42 95 32 85 Q26 78 28 65Z" fill="#2A2A2A" />

      {/* Inner fur - slightly lighter for depth */}
      <path d="M32 63 Q27 50 32 40 Q35 32 42 30 Q46 26 52 28 Q56 22 60 24 Q64 22 68 28 Q74 26 78 30 Q85 32 88 40 Q93 50 88 63 Q90 75 85 82 Q76 90 60 91 Q44 90 35 82 Q30 75 32 63Z" fill="#353535" />

      {/* White face/muzzle area */}
      <ellipse cx="60" cy="62" rx="24" ry="22" fill="white" />
      {/* White forehead blaze */}
      <path d="M52 38 Q56 32 60 34 Q64 32 68 38 Q65 48 60 50 Q55 48 52 38Z" fill="white" />

      {/* Black eye patches - round, puppy-like */}
      <ellipse cx="44" cy="52" rx="13" ry="14" fill="#2A2A2A" />
      <ellipse cx="76" cy="52" rx="13" ry="14" fill="#2A2A2A" />

      {/* Eyes - big, round, expressive like the real Nova */}
      <ellipse cx="44" cy="52" rx="8.5" ry="9" fill="white" />
      <ellipse cx="76" cy="52" rx="8.5" ry="9" fill="white" />
      {/* Irises - large, warm dark brown */}
      <circle cx="45.5" cy="52" r="6.5" fill="#3D1F0B" />
      <circle cx="77.5" cy="52" r="6.5" fill="#3D1F0B" />
      {/* Pupils */}
      <circle cx="46.5" cy="51" r="3.5" fill="#0D0D0D" />
      <circle cx="78.5" cy="51" r="3.5" fill="#0D0D0D" />
      {/* Eye sparkle - big highlights like the illustration */}
      <circle cx="49" cy="48.5" r="2.5" fill="white" />
      <circle cx="81" cy="48.5" r="2.5" fill="white" />
      <circle cx="43.5" cy="54" r="1.2" fill="white" opacity="0.6" />
      <circle cx="75.5" cy="54" r="1.2" fill="white" opacity="0.6" />

      {/* Nose - small, round, cute black nose */}
      <ellipse cx="60" cy="64" rx="4.5" ry="3.5" fill="#1A1A1A" />
      <ellipse cx="59" cy="63" rx="1.5" ry="1" fill="white" opacity="0.25" />

      {/* Mouth - happy open smile */}
      <path d="M52 68 Q56 73 60 70 Q64 73 68 68" stroke="#2A2A2A" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Tongue - pink, happy */}
      <ellipse cx="60" cy="73" rx="4.5" ry="5.5" fill="#FF7B7B" />
      <ellipse cx="60" cy="72" rx="3.5" ry="4" fill="#FF9B9B" />
      <line x1="60" y1="69.5" x2="60" y2="76" stroke="#FF6B6B" strokeWidth="0.6" />

      {/* Fluffy cheek fur tufts */}
      <path d="M28 58 Q24 55 26 50 Q29 52 31 56Z" fill="#353535" />
      <path d="M92 58 Q96 55 94 50 Q91 52 89 56Z" fill="#353535" />

      {/* Cheek blush */}
      <circle cx="36" cy="64" r="4" fill="#FFBE98" opacity="0.35" />
      <circle cx="84" cy="64" r="4" fill="#FFBE98" opacity="0.35" />

      {/* Gold collar */}
      <path d="M42 86 Q50 91 60 92 Q70 91 78 86" stroke="#D4A843" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Gold medallion */}
      <circle cx="60" cy="94" r="8" fill="url(#medallionGold2)" stroke="#B88A2A" strokeWidth="0.8" />
      <circle cx="60" cy="94" r="6" fill="none" stroke="white" strokeWidth="0.4" opacity="0.2" />
      <text x="60" y="97" textAnchor="middle" fill="white" fontSize="7.5" fontWeight="bold" fontFamily="system-ui, sans-serif">N</text>

      {/* Tiny sparkles around (like in the illustration) */}
      <circle cx="18" cy="28" r="1.5" fill="#D4A843" opacity="0.6" />
      <circle cx="102" cy="25" r="1" fill="#D4A843" opacity="0.5" />
      <circle cx="15" cy="75" r="1" fill="#64B5F6" opacity="0.4" />
      <circle cx="105" cy="70" r="1.5" fill="#FF8C42" opacity="0.4" />

      {/* Star sparkles */}
      <path d="M22 20 L23.5 24 L22 22 L20.5 24Z" fill="#D4A843" opacity="0.5" />
      <path d="M98 18 L99.5 22 L98 20 L96.5 22Z" fill="#D4A843" opacity="0.4" />

      <defs>
        <radialGradient id="novaBg2" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FFF9F0" />
          <stop offset="70%" stopColor="#FAF0E4" />
          <stop offset="100%" stopColor="#EDE2D4" />
        </radialGradient>
        <linearGradient id="medallionGold2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E4A3" />
          <stop offset="40%" stopColor="#D4A843" />
          <stop offset="100%" stopColor="#A67C28" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Nova({ size = "md", message, className = "", animate = true }: NovaProps) {
  const sizes = {
    sm: { container: "h-10 w-10", badge: 16, useImage: false },
    md: { container: "h-14 w-14", badge: 20, useImage: false },
    lg: { container: "h-24 w-24", badge: 28, useImage: true },
    xl: { container: "h-36 w-36", badge: 36, useImage: true },
  };

  const s = sizes[size];
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`${s.container} relative flex-shrink-0`}>
        <div
          className={`${s.container} rounded-full overflow-hidden shadow-warm ring-2 ring-gold/20`}
          style={animate ? { animation: "novaWiggle 4s ease-in-out infinite" } : undefined}
        >
          {s.useImage && !imgError ? (
            <img
              src="/images/nova.png"
              alt="Nova"
              className="w-full h-full object-cover object-top"
              onError={() => setImgError(true)}
            />
          ) : (
            <NovaFaceSVG className="w-full h-full" />
          )}
        </div>
        {/* Paw print badge */}
        <div
          className="absolute -bottom-0.5 -right-0.5 bg-gradient-to-br from-gold to-sunset rounded-full flex items-center justify-center shadow-sm text-white"
          style={{ width: s.badge, height: s.badge, fontSize: s.badge * 0.55 }}
        >
          <span>🐾</span>
        </div>
      </div>

      {/* Speech bubble */}
      {message && (
        <div className="relative">
          <div className="absolute left-0 top-1/2 -translate-x-1.5 -translate-y-1/2 w-3 h-3 bg-white border-l border-b border-warm-gray-dark/20 rotate-45" />
          <div className="relative rounded-2xl bg-white px-4 py-2.5 shadow-warm border border-warm-gray-dark/20">
            <p className="text-sm text-text-primary font-medium">{message}</p>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes novaWiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-2deg); }
          75% { transform: rotate(2deg); }
        }
      `}} />
    </div>
  );
}

/* Nova greeting banner for the home page */
export function NovaGreeting({ name, points, tier }: { name: string; points: number; tier: string }) {
  const greetings = [
    `Hey ${name}! Ready to explore Atlanta today?`,
    `What's good, ${name}! New spots just dropped nearby.`,
    `${name}, you're on fire! Let's keep the streak going!`,
    `Happy ${["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date().getDay()]}! Let's find something fun, ${name}.`,
  ];
  const greeting = greetings[new Date().getDay() % greetings.length];

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-gold/[0.06] via-peach/[0.04] to-coral/[0.06] border border-gold/10 p-5 sm:p-6">
      {/* Decorative paw prints */}
      <div className="absolute top-2 right-4 text-gold/[0.06] text-4xl select-none rotate-12">🐾</div>
      <div className="absolute bottom-1 right-16 text-gold/[0.04] text-2xl select-none -rotate-12">🐾</div>

      <div className="relative flex items-start gap-4">
        <Nova size="lg" animate={true} />
        <div className="flex-1 min-w-0">
          <p className="text-base sm:text-lg font-semibold text-navy">{greeting}</p>
          <p className="text-xs text-text-muted mt-1">Nova found new activations for you</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-gold to-sunset text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm">
              🐾 {points.toLocaleString()} pts
            </span>
            <span className="inline-flex items-center gap-1 bg-white text-gold-dark text-xs font-semibold px-3.5 py-1.5 rounded-full border border-gold/20 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald" />
              {tier}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
