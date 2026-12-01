import React, { JSX, SVGProps } from "react";

const HourglassEmptyIcon = ({
  width = 32,
  height = 32,
  fill = "currentColor",
  ...props
}: SVGProps<SVGSVGElement>): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
  >
    <path
      d="M9.31582 3C8.70042 3 8.20154 3.49888 8.20154 4.11429V10.8H8.21454C8.20736 10.8072 8.20737 10.8188 8.21455 10.826L13.4015 16L8.20154 21.2L8.20535 21.2038C8.20874 21.2072 8.20634 21.213 8.20154 21.213V27.8857C8.20154 28.5011 8.70042 29 9.31582 29H22.6873C23.3027 29 23.8015 28.5011 23.8015 27.8857V21.226C23.8015 21.2188 23.7957 21.213 23.7885 21.213L23.8015 21.2L18.6015 16L23.7885 10.826C23.7957 10.8188 23.7957 10.8072 23.7885 10.8H23.8015V4.11429C23.8015 3.49888 23.3027 3 22.6873 3H9.31582ZM21.2015 21.85V26.4H10.8015V21.85L16.0015 16.65L21.2015 21.85ZM16.0015 15.35L10.8015 10.15V5.6H21.2015V10.15L16.0015 15.35Z"
      fill={fill}
    />
  </svg>
);

export default HourglassEmptyIcon;
