import React, { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLOrSVGImageElement>;

export const ShadowRound = ({ className }: Props) => {
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="375"
        height="503"
        viewBox="0 0 375 503"
        fill="var(--blue-brand, #7d9cfd)"
        className={className}
      >
        <g opacity="0.3" filter="url(#filter0_f_14_1417)">
          <circle cx="188" cy="237" r="86" fill="#7D9CFD" />
        </g>
        <defs>
          <filter
            id="filter0_f_14_1417"
            x="-78"
            y="-29"
            width="532"
            height="532"
            filterUnits="userSpaceOnUse"
            color-interpolation-filters="sRGB"
          >
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="90"
              result="effect1_foregroundBlur_14_1417"
            />
          </filter>
        </defs>
      </svg>
    </>
  );
};

export const ShadowEllipsis = ({ className }: Props) => {
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="375"
        height="600"
        viewBox="0 0 375 600"
        fill="none"
        className={className}
      >
        <g opacity="0.6" filter="url(#filter0_f_14_1391)">
          <ellipse cx="188" cy="300" rx="120" ry="60" fill="#7D9CFD" />
        </g>
        <defs>
          <filter
            id="filter0_f_14_1391"
            x="-172"
            y="0"
            width="720"
            height="600"
            filterUnits="userSpaceOnUse"
            color-interpolation-filters="sRGB"
          >
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="120"
              result="effect1_foregroundBlur_14_1391"
            />
          </filter>
        </defs>
      </svg>
    </>
  );
};
