import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

export function ReactLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="-11.5 -10.23174 23 20.46348"
      className={className}
      width={size}
      height={size}
      fill="none"
      aria-label="React"
    >
      <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

export function NextjsLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      className={className}
      width={size}
      height={size}
      fill="none"
      aria-label="Next.js"
    >
      <circle cx="90" cy="90" r="88" className="nextjs-circle-badge" />
      <path
        d="M149.508 157.086L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.015 149.508 157.086Z"
        className="nextjs-n-badge"
      />
      <rect
        x="115"
        y="54"
        width="12"
        height="72"
        className="nextjs-n-badge"
      />
    </svg>
  );
}

export function TypeScriptLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      width={size}
      height={size}
      aria-label="TypeScript"
    >
      <rect width="128" height="128" rx="16" fill="#3178C6" />
      <path
        d="M68.5 73.5H80.5C83.8 73.5 86.6 74.3 88.8 75.8C91 77.3 92.1 79.5 92.1 82.5C92.1 85.5 91 87.7 88.8 89.2C86.6 90.7 83.8 91.5 80.5 91.5H74.5V107H68.5V73.5ZM74.5 86.5H80.5C82.5 86.5 84 86.1 85 85.2C86 84.3 86.5 83.1 86.5 81.7C86.5 80.3 86 79.2 85 78.4C84 77.6 82.5 77.2 80.5 77.2H74.5V86.5Z"
        fill="white"
      />
      <path
        d="M48 64.5H23V56.5H81V64.5H56V107H48V64.5Z"
        fill="white"
        transform="translate(14, 0) scale(0.72)"
      />
      <path
        d="M74.8 107.5C70.3 107.5 66.5 106.6 63.3 104.8C60.1 103 57.7 100.5 56 97.2L64.2 92.2C65.3 94.4 66.9 96.1 69 97.3C71.1 98.5 73.5 99.1 76.2 99.1C78.9 99.1 81.1 98.6 82.8 97.6C84.5 96.6 85.3 95.2 85.3 93.4C85.3 91.7 84.6 90.4 83.2 89.4C81.8 88.4 79.3 87.5 75.7 86.6L71.4 85.6C66.5 84.4 62.7 82.7 60.1 80.3C57.5 77.9 56.2 74.6 56.2 70.5C56.2 67.4 57.1 64.6 58.9 62.2C60.7 59.8 63.2 57.9 66.4 56.5C69.6 55.1 73.3 54.4 77.5 54.4C81.8 54.4 85.6 55.3 88.9 57.1C92.2 58.9 94.7 61.5 96.4 64.9L88.4 69.7C87.3 67.8 85.8 66.3 83.9 65.3C82 64.3 79.8 63.8 77.3 63.8C74.9 63.8 73 64.3 71.5 65.2C70 66.1 69.3 67.3 69.3 68.8C69.3 70.3 70 71.5 71.3 72.4C72.6 73.3 74.8 74.1 77.9 74.9L82.2 76C87.6 77.4 91.7 79.3 94.5 81.9C97.3 84.5 98.7 88 98.7 92.4C98.7 95.6 97.8 98.6 95.9 101.1C94 103.6 91.3 105.5 87.9 106.8C84.5 108.1 80.1 108.7 74.8 108.7V107.5Z"
        fill="white"
        transform="translate(18, 0) scale(0.85)"
      />
    </svg>
  );
}

export function JavaScriptLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      width={size}
      height={size}
      aria-label="JavaScript"
    >
      <rect width="128" height="128" rx="16" fill="#F7DF1E" />
      <path
        d="M67.312 103.938c3.25 5.5 7.625 9.625 15.5 9.625 6.75 0 11.25-3.375 11.25-8.125 0-5.75-4.625-7.875-12.375-11.25l-4.25-1.875c-12.25-5.25-20.375-11.875-20.375-25.75 0-12.875 9.875-22.625 25.25-22.625 10.875 0 18.625 4.375 24.375 14.375l-10.75 6.875c-2.375-4.25-5.25-6.25-10.125-6.25-4.625 0-7.875 3-7.875 6.875 0 4.75 3.125 6.75 10.375 9.875l4.25 1.875c14.75 6.375 22.875 12.875 22.875 26.875 0 15.375-12 24.125-27.875 24.125-15.625 0-25.375-8.25-29.625-18.75l9.375-5.875zM27.75 103.25l9.75-6c2.375 4 4.375 7.375 9.25 7.375 4.75 0 7.75-2.125 7.75-10.375V44.75H67v49.875c0 14.375-8.375 20.875-20.625 20.875-11.125 0-18.375-5.75-21.75-14.875"
        fill="#000000"
      />
    </svg>
  );
}

export function TailwindLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 54 33"
      className={className}
      width={size}
      height={size}
      fill="none"
      aria-label="Tailwind CSS"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"
        fill="#38BDF8"
      />
    </svg>
  );
}

export function NodeLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      width={size}
      height={size}
      aria-label="Node.js"
    >
      <path
        d="M64 4L12 34V94L64 124L116 94V34L64 4Z"
        fill="#333333"
        className="dark:fill-[#1F1F28]"
      />
      <path
        d="M64 12L20 38V90L64 116L108 90V38L64 12Z"
        fill="#5FA04E"
      />
      <path
        d="M64 24L32 42.5V85.5L64 104L96 85.5V42.5L64 24Z"
        fill="#417E38"
      />
      <path
        d="M64 36L44 47.5V74.5L64 86L84 74.5V47.5L64 36Z"
        fill="#83CD29"
      />
      <text
        x="64"
        y="67"
        textAnchor="middle"
        fill="#FFFFFF"
        fontWeight="bold"
        fontSize="17"
        fontFamily="sans-serif"
      >
        JS
      </text>
    </svg>
  );
}

export function PHPLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      width={size}
      height={size}
      aria-label="PHP"
    >
      <ellipse cx="64" cy="64" rx="60" ry="38" fill="#777BB4" />
      <text
        x="64"
        y="75"
        textAnchor="middle"
        fill="#FFFFFF"
        fontWeight="900"
        fontSize="34"
        fontStyle="italic"
        fontFamily="system-ui, sans-serif"
      >
        php
      </text>
    </svg>
  );
}

export function LaravelLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 72 72"
      className={className}
      width={size}
      height={size}
      fill="none"
      aria-label="Laravel"
    >
      <rect width="72" height="72" rx="14" fill="#FF2D20" fillOpacity="0.12" />
      <path
        d="M55.8 22.8L38.2 12.6C36.8 11.8 35.2 11.8 33.8 12.6L16.2 22.8C14.8 23.6 14 25.1 14 26.7V47.3C14 48.9 14.8 50.4 16.2 51.2L33.8 61.4C35.2 62.2 36.8 62.2 38.2 61.4L55.8 51.2C57.2 50.4 58 48.9 58 47.3V26.7C58 25.1 57.2 23.6 55.8 22.8Z"
        stroke="#FF2D20"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 26L36 38.5L57.5 26"
        stroke="#FF2D20"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M36 38.5V62"
        stroke="#FF2D20"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M25 19.5L46.5 32"
        stroke="#FF2D20"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WordPressLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      width={size}
      height={size}
      aria-label="WordPress"
    >
      <circle cx="64" cy="64" r="60" fill="#21759B" />
      <circle cx="64" cy="64" r="54" fill="none" stroke="#FFFFFF" strokeWidth="5" />
      <path
        d="M20.5 64C20.5 83.2 32.9 99.5 50.2 105.1L27.6 42.8C23.1 49.1 20.5 56.3 20.5 64ZM87.8 61.6C87.8 54.4 85.2 49.4 83 45.4C80.1 40.5 77.2 36.3 77.2 31.8C77.2 26.7 81.1 22 88.9 22C89.3 22 89.6 22 90 22.1C82.5 15.2 72.5 11 61.5 11C47.8 11 35.6 17.6 27.8 27.8C29.6 27.8 32.2 27.9 35.1 27.9C40.6 27.9 49.3 27.3 49.3 27.3C52.1 27.1 52.4 31.3 49.6 31.6C49.6 31.6 46.8 31.9 43.8 32.1L62.7 88.5L74.1 54.2L65.9 32.1C63.2 31.9 60.7 31.6 60.7 31.6C57.9 31.3 58.2 27.1 61 27.3C61 27.3 69.8 27.9 75.1 27.9C80.5 27.9 89.4 27.3 89.4 27.3C92.2 27.1 92.5 31.3 89.7 31.6C89.7 31.6 86.9 31.9 84.2 32.1L102.7 87.5L108 70.3C110 63.8 110 58.6 110 55.4C102.5 75.8 91.5 61.6 87.8 61.6ZM63.3 93.9L46.8 45.9L32.1 88.7C40.9 98 53.6 103.8 67.8 103.8C72.8 103.8 77.5 102.9 81.8 101.3L63.3 93.9ZM104.9 40.9C105.7 44.5 106.1 48.5 106.1 53.2C106.1 59.4 104.8 66.5 102.1 74.8L80.9 135.5C97.1 129.1 108.5 113.2 108.5 94.6C108.5 83.4 104.5 73.1 97.9 65.1L104.9 40.9Z"
        fill="#FFFFFF"
        transform="translate(1.5, -17.5) scale(0.97)"
      />
    </svg>
  );
}

export function ShopifyLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 109 124"
      className={className}
      width={size}
      height={size}
      fill="none"
      aria-label="Shopify"
    >
      <path
        d="M74.9 17.5C74.6 17.5 74.3 17.6 74.1 17.8C73.9 18 73.8 18.2 73.7 18.5L71.1 28.5L62.7 26.3C60.4 25.7 57.9 27.1 57.3 29.5L52.8 46.8C52.7 47.1 52.7 47.5 52.8 47.8C53 48.1 53.2 48.3 53.5 48.4L65.5 51.5C65.8 51.6 66.2 51.6 66.5 51.4C66.8 51.3 67 51 67.1 50.7L71.6 33.4C71.8 32.6 72.4 32.1 73.1 32L78.8 30.5L74.9 17.5Z"
        fill="#5E8E3E"
      />
      <path
        d="M74.1 17.8L71.1 28.5L78.8 30.5L74.9 17.5C74.6 17.5 74.3 17.6 74.1 17.8Z"
        fill="#95BF47"
      />
      <path
        d="M89.2 30.1L74.6 26.3L64.4 23.6L63.3 27.7C63.2 28.2 63.4 28.6 63.7 28.8L84.8 46.2C85.2 46.5 85.7 46.4 86 46L91.7 32.7C92.1 31.8 91 30.6 89.2 30.1Z"
        fill="#95BF47"
      />
      <path
        d="M91.8 32.6L86.2 45.9C85.8 46.3 85.3 46.4 84.9 46.1L63.8 28.7C63.5 28.5 63.3 28.1 63.4 27.6L64.5 23.5L47.7 28C45.2 28.7 44.9 29.2 44.6 31.7L38.4 82.2L91.7 93.3L107.5 40.2C108.6 36.5 106.3 32.8 102.6 32.1L91.8 32.6Z"
        fill="#7AB55C"
      />
      <path
        d="M38.4 82.2L58.5 119.5C59.3 121 61.2 121.7 62.8 120.9L91.7 93.3L38.4 82.2Z"
        fill="#5E8E3E"
      />
      <path
        d="M38.4 82.2L1.5 56.4C0.2 55.5 -0.4 53.8 0.3 52.3L15.3 21.7C16.1 20.1 18 19.3 19.6 20L47.8 27.9L38.4 82.2Z"
        fill="#95BF47"
      />
      <path
        d="M74.8 54.3C66.8 54.3 62.4 58.7 62.4 63.8C62.4 74.4 77.2 73.7 77.2 82.7C77.2 86.4 74.2 88.7 69.8 88.7C63.8 88.7 59.8 85.5 59.8 85.5L57.5 94.6C57.5 94.6 62.5 97.4 69.4 97.4C78.4 97.4 84.8 92.4 84.8 83.3C84.8 72 70.3 71.9 70.3 64.9C70.3 62 72.8 59.9 76.2 59.9C79.7 59.9 82.8 61.6 84.4 62.7L87 54.1C85.5 53 80.5 54.3 74.8 54.3Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function WooCommerceLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      width={size}
      height={size}
      aria-label="WooCommerce"
    >
      <rect width="128" height="128" rx="28" fill="#96588A" />
      <path
        d="M26 44C26 38.5 30.5 34 36 34H92C97.5 34 102 38.5 102 44V74C102 79.5 97.5 84 92 84H74L61 97L56 84H36C30.5 84 26 79.5 26 74V44Z"
        fill="#FFFFFF"
      />
      <text
        x="64"
        y="65"
        textAnchor="middle"
        fill="#96588A"
        fontWeight="900"
        fontSize="17"
        fontFamily="sans-serif"
        letterSpacing="1"
      >
        WOO
      </text>
    </svg>
  );
}

export function AWSLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      width={size}
      height={size}
      aria-label="AWS"
    >
      <rect
        width="128"
        height="128"
        rx="24"
        fill="#232F3E"
        className="stroke-slate-300 dark:stroke-white/10"
        strokeWidth="3"
      />
      <text
        x="64"
        y="58"
        textAnchor="middle"
        fill="#FFFFFF"
        fontWeight="800"
        fontSize="34"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.5"
      >
        aws
      </text>
      <path
        d="M32 78C52 92 76 92 96 78"
        stroke="#FF9900"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M93 72L98 80L90 82"
        fill="#FF9900"
        stroke="#FF9900"
        strokeWidth="2"
      />
    </svg>
  );
}

export function MySQLLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      width={size}
      height={size}
      aria-label="MySQL"
    >
      <rect width="128" height="128" rx="20" fill="#00758F" />
      <text
        x="64"
        y="74"
        textAnchor="middle"
        fill="#F29111"
        fontWeight="900"
        fontSize="24"
        fontFamily="system-ui, sans-serif"
      >
        MySQL
      </text>
    </svg>
  );
}

export function FigmaLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 38 57"
      className={className}
      width={size}
      height={size}
      fill="none"
      aria-label="Figma"
    >
      <path
        d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z"
        fill="#1ABCFE"
      />
      <path
        d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z"
        fill="#0ACF83"
      />
      <path
        d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z"
        fill="#FF7262"
      />
      <path
        d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z"
        fill="#F24E1E"
      />
      <path
        d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z"
        fill="#A259FF"
      />
    </svg>
  );
}

export function GitLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      width={size}
      height={size}
      fill="none"
      aria-label="Git"
    >
      <rect width="128" height="128" rx="20" fill="#F05032" fillOpacity="0.12" />
      <g transform="translate(18, 18) scale(0.72)">
        <path
          d="M124.6 57.6L69.4 2.4C66.2-0.8 61-0.8 57.8 2.4L44.8 15.4L58.8 29.4C62.2 28.2 66.2 29 69.2 32C72.2 35 73 39 71.8 42.4L85.2 55.8C88.6 54.6 92.6 55.4 95.6 58.4C99.8 62.6 99.8 69.4 95.6 73.6C91.4 77.8 84.6 77.8 80.4 73.6C77.4 70.6 76.6 66.6 77.8 63.2L65 50.4V84.8C66.2 85.8 67.2 87 67.8 88.4C70.4 93.8 68.2 100.2 62.8 102.8C57.4 105.4 51 103.2 48.4 97.8C45.8 92.4 48 86 53.4 83.4C55.4 82.4 57.6 82.2 59.8 82.6V49.2C57.6 49.6 55.4 49.4 53.4 48.4C49 46.2 46.4 41.8 47 37.2L33.4 23.6L2.4 54.6C-0.8 57.8-0.8 63 2.4 66.2L57.6 121.4C60.8 124.6 66 124.6 69.2 121.4L124.6 66C127.8 63 127.8 57.8 124.6 57.6Z"
          fill="#F05032"
        />
      </g>
    </svg>
  );
}

export function GitHubLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 98 96"
      className={className}
      width={size}
      height={size}
      aria-label="GitHub"
    >
      <path
        className="github-mark"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.215-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
      />
    </svg>
  );
}

export function VercelLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 116 100"
      className={className}
      width={size}
      height={size}
      aria-label="Vercel"
    >
      <path fillRule="evenodd" clipRule="evenodd" d="M57.5 0L115 100H0L57.5 0z" className="vercel-triangle" />
    </svg>
  );
}

export function GraphQLLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      width={size}
      height={size}
      fill="none"
      aria-label="GraphQL"
    >
      <rect width="400" height="400" rx="80" fill="#E10098" fillOpacity="0.12" />
      <g transform="translate(40, 40) scale(0.8)">
        <polygon
          points="200,30 350,115 350,285 200,370 50,285 50,115"
          stroke="#E10098"
          strokeWidth="14"
          fill="none"
        />
        <polygon
          points="200,60 325,275 75,275"
          stroke="#E10098"
          strokeWidth="14"
          fill="none"
        />
        <polygon
          points="200,340 325,125 75,125"
          stroke="#E10098"
          strokeWidth="14"
          fill="none"
        />
        <circle cx="200" cy="30" r="22" fill="#E10098" />
        <circle cx="350" cy="115" r="22" fill="#E10098" />
        <circle cx="350" cy="285" r="22" fill="#E10098" />
        <circle cx="200" cy="370" r="22" fill="#E10098" />
        <circle cx="50" cy="285" r="22" fill="#E10098" />
        <circle cx="50" cy="115" r="22" fill="#E10098" />
      </g>
    </svg>
  );
}

export function DockerLogo({ className = "w-6 h-6", size }: LogoProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      width={size}
      height={size}
      fill="none"
      aria-label="Docker"
    >
      <rect width="128" height="128" rx="20" fill="#2496ED" fillOpacity="0.12" />
      <g transform="translate(14, 28) scale(0.78)" fill="#2496ED">
        <path d="M117.8 38.6c-1.8-1.3-5.8-2.1-11.7-.8-.8-4.8-3.7-8.8-8.2-11.7l-3.2 2.5c3.6 2.4 5.9 5.8 6.4 9.9-5.1 2.3-9.1 6.8-10.9 12.3H5.6c-.6 2.3-.9 4.7-.9 7.2 0 7.7 3.3 14.9 9.3 20.7 7.7 7.5 18.7 11.7 30.6 11.7 26.6 0 49.3-15.8 55.4-38.3 4.2.4 12.2.4 17.5-6.1.4-.5.8-1 1-1.6-.2-.8-.4-1.4-.7-1.8zM24.7 44.4h9.3v9.3h-9.3v-9.3zm12.4 0h9.3v9.3h-9.3v-9.3zm12.4 0h9.3v9.3h-9.3v-9.3zm12.4 0h9.3v9.3h-9.3v-9.3zm-37.2-12.4h9.3v9.3h-9.3V32zm12.4 0h9.3v9.3h-9.3V32zm12.4 0h9.3v9.3h-9.3V32zm12.4 0h9.3v9.3h-9.3V32zm-24.8-12.4h9.3v9.3h-9.3v-9.3zm12.4 0h9.3v9.3h-9.3v-9.3z" />
      </g>
    </svg>
  );
}
