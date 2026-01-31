import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m15.31 15.31-2.62-2.62" />
      <path d="M12 12 9.32 9.32" />
      <path d="M16 7h2v2" />
      <path d="m8 17-2-2" />
      <path d="M7 8V6" />
      <path d="m17 16 2 2" />
    </svg>
  ),
};

export type Icon = keyof typeof Icons;
