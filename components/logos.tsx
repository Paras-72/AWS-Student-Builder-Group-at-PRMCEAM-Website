import React from 'react';

export function VywsLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="60%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </radialGradient>
        <linearGradient id="shield-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F3F4F6" />
        </linearGradient>
        <linearGradient id="orange-arch" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#EA580C" />
          <stop offset="50%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>

      {/* Sun/Flame Outer Ray Ring */}
      <g transform="translate(60, 48)">
        {/* Render 32 flame petals */}
        {Array.from({ length: 32 }).map((_, i) => {
          const angle = (i * 360) / 32;
          return (
            <path
              key={i}
              d="M0 -36 C2 -32, 4 -32, 0 -26 C-4 -32, -2 -32, 0 -36 Z"
              fill="#DC2626"
              transform={`rotate(${angle})`}
            />
          );
        })}
        {/* Inner gold disk representing the sun rays text ring */}
        <circle cx="0" cy="0" r="26" fill="url(#sun-glow)" stroke="#EA580C" strokeWidth="1" />
        
        {/* Central Triangle Shield */}
        <polygon points="0,-16 -21,21 21,21" fill="url(#shield-grad)" stroke="#1F2937" strokeWidth="1.5" />
        
        {/* Simple elegant worker silhouette and pickaxe */}
        {/* Worker body */}
        <path d="M-2,13 L2,13 L3,5 L1,1 L-1,1 L-3,5 Z" fill="#111827" />
        {/* Head */}
        <circle cx="0" cy="-1" r="2" fill="#111827" />
        {/* Arms holding pickaxe */}
        <path d="M-5,3 L-1,1 L2,1 L4,5" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" />
        {/* Pickaxe */}
        <path d="M-8,0 L-2,2 L4,4" stroke="#4B5563" strokeWidth="1" strokeLinecap="round" />
        <path d="M-9,-4 C-8,-2, -7,1, -6,3" stroke="#111827" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* Bottom Orange Ribbon Arch */}
      <path d="M12,85 C35,110 85,110 108,85 L98,75 C80,95 40,95 22,75 Z" fill="url(#orange-arch)" />
      
      {/* Tiny text representing VYWS AMRAVATI */}
      <path id="ribbon-text-path-v" d="M22,82 C38,100 82,100 98,82" fill="none" />
      <text fill="#FFFFFF" fontSize="5.5" fontWeight="black" fontFamily="monospace">
        <textPath href="#ribbon-text-path-v" startOffset="50%" textAnchor="middle">
          VYWS AMRAVATI
        </textPath>
      </text>
    </svg>
  );
}

export function PrmceamLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Central Square Frame */}
      <path d="M30 30H70V70H30V30ZM38 38V62H62V38H38Z" fill="#A855F7" />
      
      {/* Top Prongs */}
      <rect x="30" y="14" width="8" height="16" fill="#A855F7" />
      <rect x="46" y="14" width="8" height="16" fill="#A855F7" />
      <rect x="62" y="14" width="8" height="16" fill="#A855F7" />
      <rect x="30" y="22" width="40" height="8" fill="#A855F7" />

      {/* Bottom Prongs */}
      <rect x="30" y="70" width="8" height="16" fill="#A855F7" />
      <rect x="46" y="70" width="8" height="16" fill="#A855F7" />
      <rect x="62" y="70" width="8" height="16" fill="#A855F7" />
      <rect x="30" y="70" width="40" height="8" fill="#A855F7" />

      {/* Left Prongs */}
      <rect x="14" y="30" width="16" height="8" fill="#A855F7" />
      <rect x="14" y="46" width="16" height="8" fill="#A855F7" />
      <rect x="14" y="62" width="16" height="8" fill="#A855F7" />
      <rect x="22" y="30" width="8" height="40" fill="#A855F7" />

      {/* Right Prongs */}
      <rect x="70" y="30" width="16" height="8" fill="#A855F7" />
      <rect x="70" y="46" width="16" height="8" fill="#A855F7" />
      <rect x="70" y="62" width="16" height="8" fill="#A855F7" />
      <rect x="70" y="30" width="8" height="40" fill="#A855F7" />
    </svg>
  );
}

export function AwsLogo({ className = "w-12 h-6", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 304 182" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* "aws" text path */}
      <path
        fill="currentColor"
        d="M86.4,66.4c0,3.7,0.4,6.7,1.1,8.9c0.8,2.2,1.8,4.6,3.2,7.2c0.5,0.8,0.7,1.6,0.7,2.3c0,1-0.6,2-1.9,3l-6.3,4.2c-0.9,0.6-1.8,0.9-2.6,0.9c-1,0-2-0.5-3-1.4C76.2,90,75,88.4,74,86.8c-1-1.7-2-3.6-3.1-5.9c-7.8,9.2-17.6,13.8-29.4,13.8c-8.4,0-15.1-2.4-20-7.2c-4.9-4.8-7.4-11.2-7.4-19.2c0-8.5,3-15.4,9.1-20.6c6.1-5.2,14.2-7.8,24.5-7.8c3.4,0,6.9,0.3,10.6,0.8c3.7,0.5,7.5,1.3,11.5,2.2v-7.3c0-7.6-1.6-12.9-4.7-16c-3.2-3.1-8.6-4.6-16.3-4.6c-3.5,0-7.1,0.4-10.8,1.3c-3.7,0.9-7.3,2-10.8,3.4c-1.6,0.7-2.8,1.1-3.5,1.3c-0.7,0.2-1.2,0.3-1.6,0.3c-1.4,0-2.1-1-2.1-3.1v-4.9c0-1.6,0.2-2.8,0.7-3.5c0.5-0.7,1.4-1.4,2.8-2.1c3.5-1.8,7.7-3.3,12.6-4.5c4.9-1.3,10.1-1.9,15.6-1.9c11.9,0,20.6,2.7,26.2,8.1c5.5,5.4,8.3,13.6,8.3,24.6V66.4z M45.8,81.6c3.3,0,6.7-0.6,10.3-1.8c3.6-1.2,6.8-3.4,9.5-6.4c1.6-1.9,2.8-4,3.4-6.4c0.6-2.4,1-5.3,1-8.7v-4.2c-2.9-0.7-6-1.3-9.2-1.7c-3.2-0.4-6.3-0.6-9.4-0.6c-6.7,0-11.6,1.3-14.9,4c-3.3,2.7-4.9,6.5-4.9,11.5c0,4.7,1.2,8.2,3.7,10.6C37.7,80.4,41.2,81.6,45.8,81.6z M126.1,92.4c-1.8,0-3-0.3-3.8-1c-0.8-0.6-1.5-2-2.1-3.9L96.7,10.2c-0.6-2-0.9-3.3-0.9-4c0-1.6,0.8-2.5,2.4-2.5h9.8c1.9,0,3.2,0.3,3.9,1c0.8,0.6,1.4,2,2,3.9l16.8,66.2l15.6-66.2c0.5-2,1.1-3.3,1.9-3.9c0.8-0.6,2.2-1,4-1h8c1.9,0,3.2,0.3,4,1c0.8,0.6,1.5,2,1.9,3.9l15.8,67l17.3-67c0.6-2,1.3-3.3,2-3.9c0.8-0.6,2.1-1,3.9-1h9.3c1.6,0,2.5,0.8,2.5,2.5c0,0.5-0.1,1-0.2,1.6c-0.1,0.6-0.3,1.4-0.7,2.5l-24.1,77.3c-0.6,2-1.3,3.3-2.1,3.9c-0.8,0.6-2.1,1-3.8,1h-8.6c-1.9,0-3.2-0.3-4-1c-0.8-0.7-1.5-2-1.9-4L156,23l-15.4,64.4c-0.5,2-1.1,3.3-1.9,4c-0.8,0.7-2.2,1-4,1H126.1z M254.6,95.1c-5.2,0-10.4-0.6-15.4-1.8c-5-1.2-8.9-2.5-11.5-4c-1.6-0.9-2.7-1.9-3.1-2.8c-0.4-0.9-0.6-1.9-0.6-2.8v-5.1c0-2.1,0.8-3.1,2.3-3.1c0.6,0,1.2,0.1,1.8,0.3c0.6,0.2,1.5,0.6,2.5,1c3.4,1.5,7.1,2.7,11,3.5c4,0.8,7.9,1.2,11.9,1.2c6.3,0,11.2-1.1,14.6-3.3c3.4-2.2,5.2-5.4,5.2-9.5c0-2.8-0.9-5.1-2.7-7c-1.8-1.9-5.2-3.6-10.1-5.2L246,52c-7.3-2.3-12.7-5.7-16-10.2c-3.3-4.4-5-9.3-5-14.5c0-4.2,0.9-7.9,2.7-11.1c1.8-3.2,4.2-6,7.2-8.2c3-2.3,6.4-4,10.4-5.2c4-1.2,8.2-1.7,12.6-1.7c2.2,0,4.5,0.1,6.7,0.4c2.3,0.3,4.4,0.7,6.5,1.1c2,0.5,3.9,1,5.7,1.6c1.8,0.6,3.2,1.2,4.2,1.8c1.4,0.8,2.4,1.6,3,2.5c0.6,0.8,0.9,1.9,0.9,3.3v4.7c0,2.1-0.8,3.2-2.3,3.2c-0.8,0-2.1-0.4-3.8-1.2c-5.7-2.6-12.1-3.9-19.2-3.9c-5.7,0-10.2,0.9-13.3,2.8c-3.1,1.9-4.7,4.8-4.7,8.9c0,2.8,1,5.2,3,7.1c2,1.9,5.7,3.8,11,5.5l14.2,4.5c7.2,2.3,12.4,5.5,15.5,9.6c3.1,4.1,4.6,8.8,4.6,14c0,4.3-0.9,8.2-2.6,11.6c-1.8,3.4-4.2,6.4-7.3,8.8c-3.1,2.5-6.8,4.3-11.1,5.6C264.4,94.4,259.7,95.1,254.6,95.1z"
      />
      {/* "smile" graphic with arrow */}
      <g>
        <path
          fill="currentColor"
          d="M273.5,143.7c-32.9,24.3-80.7,37.2-121.8,37.2c-57.6,0-109.5-21.3-148.7-56.7c-3.1-2.8-0.3-6.6,3.4-4.4c42.4,24.6,94.7,39.5,148.8,39.5c36.5,0,76.6-7.6,113.5-23.2C274.2,133.6,278.9,139.7,273.5,143.7z"
        />
        <path
          fill="currentColor"
          d="M287.2,128.1c-4.2-5.4-27.8-2.6-38.5-1.3c-3.2,0.4-3.7-2.4-0.8-4.5c18.8-13.2,49.7-9.4,53.3-5c3.6,4.5-1,35.4-18.6,50.2c-2.7,2.3-5.3,1.1-4.1-1.9C282.5,155.7,291.4,133.4,287.2,128.1z"
        />
      </g>
    </svg>
  );
}

export function SbgFullLogoLockup({ className = "", awsStyle, chipStyle, subtitleStyle }: { className?: string; awsStyle?: React.CSSProperties; chipStyle?: React.CSSProperties; subtitleStyle?: React.CSSProperties }) {
  return (
    <div className={`flex items-center gap-2 sm:gap-3.5 text-white ${className}`}>
      {/* AWS Logo with white arrow/smile */}
      <AwsLogo style={awsStyle} className="w-[50px] h-[30px] sm:w-[65px] sm:h-[39px] shrink-0 text-white" />
      
      {/* Elegant thin vertical divider */}
      <div className="w-[1.5px] h-6 sm:h-8 bg-white/20 shrink-0" />
      
      {/* Microprocessor chip in solid clean white */}
      <svg style={chipStyle} className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-white" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Central Square Frame */}
        <path d="M30 30H70V70H30V30ZM38 38V62H62V38H38Z" fill="currentColor" />
        {/* Top Prongs */}
        <rect x="30" y="14" width="8" height="16" fill="currentColor" />
        <rect x="46" y="14" width="8" height="16" fill="currentColor" />
        <rect x="62" y="14" width="8" height="16" fill="currentColor" />
        <rect x="30" y="22" width="40" height="8" fill="currentColor" />
        {/* Bottom Prongs */}
        <rect x="30" y="70" width="8" height="16" fill="currentColor" />
        <rect x="46" y="70" width="8" height="16" fill="currentColor" />
        <rect x="62" y="70" width="8" height="16" fill="currentColor" />
        <rect x="30" y="70" width="40" height="8" fill="currentColor" />
        {/* Left Prongs */}
        <rect x="14" y="30" width="16" height="8" fill="currentColor" />
        <rect x="14" y="46" width="16" height="8" fill="currentColor" />
        <rect x="14" y="62" width="16" height="8" fill="currentColor" />
        <rect x="22" y="30" width="8" height="40" fill="currentColor" />
        {/* Right Prongs */}
        <rect x="70" y="30" width="16" height="8" fill="currentColor" />
        <rect x="70" y="46" width="16" height="8" fill="currentColor" />
        <rect x="70" y="62" width="16" height="8" fill="currentColor" />
        <rect x="70" y="30" width="8" height="40" fill="currentColor" />
      </svg>
      
      {/* Professional Typographic Brand Label Lockup */}
      <div className="flex flex-col justify-center select-none font-sans leading-none min-w-0 overflow-hidden border-b border-white/20 pb-0.5 sm:pb-1">
        <span className="font-bold tracking-wide text-[12px] sm:text-[13px] text-white truncate">
          Student Builder Group
        </span>
        <span style={subtitleStyle} className="font-semibold tracking-[0.14em] text-[8.5px] sm:text-[9.5px] text-white/70 mt-[2px] sm:mt-[3px] truncate">
          AT PRMCEAM
        </span>
      </div>
    </div>
  );
}
