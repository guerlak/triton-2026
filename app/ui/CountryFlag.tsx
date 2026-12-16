import React from "react";

interface CountryFlagProps {
  flag?: string;
  country?: string;
  className?: string;
}

/**
 * Extracts a lowercase 2-letter ISO country code from a flag emoji (Regional Indicator Symbols)
 * or a plain 2-letter code (e.g. "🇧🇷" -> "br", "PT" -> "pt").
 */
function extractIsoCode(flag?: string): string | null {
  if (!flag) return null;
  const trimmed = flag.trim();

  if (/^[a-zA-Z]{2}$/.test(trimmed)) {
    return trimmed.toLowerCase();
  }

  const codePoints = Array.from(trimmed).map(
    (char) => char.codePointAt(0) ?? 0,
  );
  if (
    codePoints.length >= 2 &&
    codePoints[0] >= 0x1f1e6 &&
    codePoints[0] <= 0x1f1ff &&
    codePoints[1] >= 0x1f1e6 &&
    codePoints[1] <= 0x1f1ff
  ) {
    const first = String.fromCharCode(codePoints[0] - 0x1f1e6 + 97);
    const second = String.fromCharCode(codePoints[1] - 0x1f1e6 + 97);
    return `${first}${second}`;
  }

  return null;
}

export default function CountryFlag({
  flag,
  country,
  className = "w-7 h-5",
}: CountryFlagProps) {
  const iso = extractIsoCode(flag);

  if (!iso) {
    return flag ? <span>{flag}</span> : null;
  }

  return (
    <img
      src={`https://flagcdn.com/${iso}.svg`}
      alt={country ? `${country} flag` : `${iso.toUpperCase()} flag`}
      loading="lazy"
      className={`inline-block object-cover rounded-[3px] shadow-sm shrink-0 ${className}`}
    />
  );
}
