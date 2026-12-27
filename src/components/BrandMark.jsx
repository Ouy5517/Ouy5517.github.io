import { useId } from "react";

export function BrandMark() {
  const gradientId = useId();
  return (
    <span className="brand-lockup">
      <svg className="brand-mark" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="3" y1="3" x2="25" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8052ff" />
            <stop offset="100%" stopColor="#15846e" />
          </linearGradient>
        </defs>
        <polygon points="14,2 26,24 2,24" stroke={`url(#${gradientId})`} strokeWidth="2.2" fill="none" />
        <polygon points="14,9 20.5,21 7.5,21" fill={`url(#${gradientId})`} fillOpacity="0.85" />
      </svg>
      <span>Ouy5517</span>
    </span>
  );
}
