/**
 * Bespoke, colourful vector illustrations for each E-Sevai syllabus category.
 * Inspired by the supplied syllabus poster using original geometric artwork.
 */
export function ServiceIllustration({ categoryId, className = 'h-16 w-16' }) {
  switch (categoryId) {
    case 'aadhaar':
      return (
        <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
          <rect width="72" height="72" rx="18" fill="url(#aadhaar-bg)" />
          <defs>
            <linearGradient id="aadhaar-bg" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EFF6FF" />
              <stop offset="1" stopColor="#DBEAFE" />
            </linearGradient>
          </defs>
          {/* Sun / biometric arcs */}
          <path d="M16 42C16 30.954 24.954 22 36 22C47.046 22 56 30.954 56 42" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M22 42C22 34.268 28.268 28 36 28C43.732 28 50 34.268 50 42" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M28 42C28 37.582 31.582 34 36 34C40.418 34 44 37.582 44 42" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="36" cy="42" r="3.5" fill="#1D4ED8" />
          <rect x="20" y="48" width="32" height="6" rx="3" fill="#2563EB" />
          <rect x="25" y="50" width="22" height="2" rx="1" fill="#BFDBFE" />
        </svg>
      );

    case 'pan':
      return (
        <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
          <rect width="72" height="72" rx="18" fill="url(#pan-bg)" />
          <defs>
            <linearGradient id="pan-bg" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ECFDF5" />
              <stop offset="1" stopColor="#D1FAE5" />
            </linearGradient>
          </defs>
          <rect x="11" y="18" width="50" height="36" rx="7" fill="url(#pan-card)" stroke="#059669" strokeWidth="2" />
          <defs>
            <linearGradient id="pan-card" x1="11" y1="18" x2="61" y2="54" gradientUnits="userSpaceOnUse">
              <stop stopColor="#BFDBFE" />
              <stop offset="0.55" stopColor="#E0F2FE" />
              <stop offset="1" stopColor="#A7F3D0" />
            </linearGradient>
          </defs>
          <rect x="15" y="22" width="42" height="6" rx="2" fill="#1E3A8A" />
          <rect x="16" y="32" width="12" height="14" rx="3" fill="#10B981" />
          <circle cx="22" cy="37" r="2.5" fill="#FFFFFF" />
          <path d="M18 44C18 42.3 19.8 41 22 41C24.2 41 26 42.3 26 44" fill="#FFFFFF" />
          <rect x="32" y="33" width="21" height="3" rx="1.5" fill="#1E40AF" />
          <rect x="32" y="39" width="16" height="3" rx="1.5" fill="#047857" />
          <rect x="32" y="45" width="19" height="3" rx="1.5" fill="#64748B" />
        </svg>
      );

    case 'ration':
      return (
        <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
          <rect width="72" height="72" rx="18" fill="url(#ration-bg)" />
          <defs>
            <linearGradient id="ration-bg" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F5F3FF" />
              <stop offset="1" stopColor="#EDE9FE" />
            </linearGradient>
          </defs>
          <rect x="16" y="14" width="40" height="44" rx="7" fill="#FEF3C7" stroke="#7C3AED" strokeWidth="2.5" />
          <rect x="16" y="14" width="40" height="12" rx="6" fill="#7C3AED" />
          <rect x="24" y="19" width="24" height="3" rx="1.5" fill="#FDE68A" />
          <rect x="22" y="32" width="14" height="3" rx="1.5" fill="#6D28D9" />
          <rect x="22" y="38" width="28" height="3" rx="1.5" fill="#94A3B8" />
          <rect x="22" y="44" width="22" height="3" rx="1.5" fill="#94A3B8" />
          <circle cx="46" cy="49" r="5" fill="#10B981" />
          <path d="M44 49L45.5 50.5L48.5 47.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'voter':
      return (
        <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
          <rect width="72" height="72" rx="18" fill="url(#voter-bg)" />
          <defs>
            <linearGradient id="voter-bg" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ECFDF5" />
              <stop offset="1" stopColor="#CCFBF1" />
            </linearGradient>
          </defs>
          {/* Tricolour ballot card + check */}
          <rect x="15" y="16" width="42" height="40" rx="8" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.5" />
          <rect x="20" y="22" width="32" height="6" rx="2" fill="#F97316" />
          <rect x="20" y="31" width="32" height="6" rx="2" fill="#E2E8F0" />
          <rect x="20" y="40" width="32" height="6" rx="2" fill="#16A34A" />
          <circle cx="49" cy="48" r="9" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M45.5 48L48 50.5L52.8 45.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'certificates':
      return (
        <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
          <rect width="72" height="72" rx="18" fill="url(#cert-bg)" />
          <defs>
            <linearGradient id="cert-bg" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFBEB" />
              <stop offset="1" stopColor="#FFEDD5" />
            </linearGradient>
          </defs>
          <rect x="15" y="14" width="42" height="36" rx="6" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2.5" />
          <rect x="21" y="21" width="22" height="3.5" rx="1.75" fill="#2563EB" />
          <rect x="21" y="28" width="30" height="3" rx="1.5" fill="#CBD5E1" />
          <rect x="21" y="34" width="26" height="3" rx="1.5" fill="#CBD5E1" />
          <rect x="21" y="40" width="16" height="3" rx="1.5" fill="#94A3B8" />
          {/* Seal & Ribbons */}
          <path d="M45 45L42 59L47 56L52 59L49 45" fill="#2563EB" />
          <circle cx="47" cy="42" r="8" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="47" cy="42" r="4" fill="#FEF3C7" />
        </svg>
      );

    case 'other':
      return (
        <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
          <rect width="72" height="72" rx="18" fill="url(#other-bg)" />
          <defs>
            <linearGradient id="other-bg" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ECFEFF" />
              <stop offset="1" stopColor="#E0F2FE" />
            </linearGradient>
          </defs>
          <rect x="18" y="15" width="36" height="44" rx="7" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="27" y="11" width="18" height="8" rx="4" fill="#0284C7" />
          <path d="M23 28L25.5 30.5L29 26.5" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="33" y="27" width="15" height="3" rx="1.5" fill="#334155" />
          <path d="M23 37L25.5 39.5L29 35.5" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="33" y="36" width="15" height="3" rx="1.5" fill="#64748B" />
          <path d="M23 46L25.5 48.5L29 44.5" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="33" y="45" width="12" height="3" rx="1.5" fill="#64748B" />
          <circle cx="51" cy="50" r="8" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M47.5 50L50 52.5L54.5 47.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'land':
      return (
        <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
          <rect width="72" height="72" rx="18" fill="url(#land-bg)" />
          <defs>
            <linearGradient id="land-bg" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EEF2FF" />
              <stop offset="1" stopColor="#F3E8FF" />
            </linearGradient>
          </defs>
          {/* Green plot + house */}
          <path d="M12 52C20 45 52 45 60 52V56C60 58.2 58.2 60 56 60H16C13.8 60 12 58.2 12 56V52Z" fill="#22C55E" />
          <path d="M19 34L36 18L53 34" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="23" y="33" width="26" height="17" rx="2" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.2" />
          <rect x="32" y="40" width="8" height="10" rx="1.5" fill="#F59E0B" />
          <rect x="26" y="37" width="4" height="4" rx="1" fill="#60A5FA" />
          <rect x="42" y="37" width="4" height="4" rx="1" fill="#60A5FA" />
        </svg>
      );

    case 'utility':
      return (
        <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
          <rect width="72" height="72" rx="18" fill="url(#util-bg)" />
          <defs>
            <linearGradient id="util-bg" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F7FEE7" />
              <stop offset="1" stopColor="#DCFCE7" />
            </linearGradient>
          </defs>
          {/* Glowing bulb */}
          <path d="M36 14V18M21 20L24 23M51 20L48 23M16 33H20M52 33H56" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M36 21C29.373 21 24 26.373 24 33C24 37.5 26.5 41.4 30 43.4V47H42V43.4C45.5 41.4 48 37.5 48 33C48 26.373 42.627 21 36 21Z" fill="#FACC15" stroke="#D97706" strokeWidth="2.2" />
          <rect x="30" y="48" width="12" height="4" rx="1.5" fill="#64748B" />
          <rect x="32" y="53" width="8" height="4" rx="2" fill="#475569" />
          <path d="M33 34L36 30L35 34H39L36 39L37 34H33Z" fill="#FFFFFF" />
        </svg>
      );

    case 'food':
      return (
        <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
          <rect width="72" height="72" rx="18" fill="url(#food-bg)" />
          <defs>
            <linearGradient id="food-bg" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDF2F8" />
              <stop offset="1" stopColor="#FCE7F3" />
            </linearGradient>
          </defs>
          <circle cx="36" cy="36" r="20" fill="#FFFFFF" stroke="#DB2777" strokeWidth="2.5" />
          <path d="M22 37H50C50 44.732 43.732 51 36 51C28.268 51 22 44.732 22 37Z" fill="#EC4899" />
          <path d="M36 21C36 21 43 23 43 30C38 31 35 28 36 21Z" fill="#10B981" />
          <path d="M34 32C30 32 28 27 29 24C33 24 35 28 34 32Z" fill="#F59E0B" />
          <circle cx="51" cy="22" r="7" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M48 22L50 24L54 20" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
          <rect width="72" height="72" rx="18" fill="url(#extra-bg)" />
          <defs>
            <linearGradient id="extra-bg" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFF1F2" />
              <stop offset="1" stopColor="#FEF3C7" />
            </linearGradient>
          </defs>
          {/* Mobile & Citizen Digital Services */}
          <rect x="23" y="13" width="26" height="46" rx="6" fill="#1E293B" />
          <rect x="26" y="18" width="20" height="33" rx="3" fill="#FFFFFF" />
          <rect x="29" y="22" width="14" height="8" rx="2" fill="url(#screen-grad)" />
          <defs>
            <linearGradient id="screen-grad" x1="29" y1="22" x2="43" y2="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EC4899" />
              <stop offset="1" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <rect x="29" y="33" width="6" height="6" rx="1.5" fill="#3B82F6" />
          <rect x="37" y="33" width="6" height="6" rx="1.5" fill="#10B981" />
          <rect x="29" y="42" width="14" height="5" rx="1.5" fill="#8B5CF6" />
          <circle cx="36" cy="55" r="1.8" fill="#94A3B8" />
          <circle cx="54" cy="20" r="5" fill="#FACC15" />
        </svg>
      );
  }
}

