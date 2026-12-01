import React from "react";

const BugIcon = ({
  width = 20,
  height = 20,
}: {
  width?: number | string;
  height?: number | string;
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <mask
      id="mask0_8006_4237"
      style={{ maskType: "luminance" }}
      maskUnits="userSpaceOnUse"
      x="1"
      y="1"
      width="18"
      height="18"
    >
      <path
        d="M10.1474 17.2039C14.9474 17.2039 15.7474 13.0167 15.7474 11.6039V6.00391H4.54736V11.6039C4.54736 12.9839 5.34736 17.2039 10.1474 17.2039Z"
        fill="#555555"
        stroke="white"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M2.14746 3.60352L4.54746 6.00352ZM18.1475 3.60352L15.7475 6.00352ZM2.14746 11.2035H4.54746ZM18.1475 11.2035H15.7475ZM3.34746 18.0035L5.74746 15.6035ZM16.9475 18.0035L14.5475 15.6035ZM10.1475 17.2035V6.00352ZM6.51546 16.0195C7.34826 16.7171 8.51706 17.2035 10.1475 17.2035C11.7919 17.2035 12.9671 16.7119 13.8011 16.0091"
        fill="#71717A"
      />
      <path
        d="M2.14746 3.60352L4.54746 6.00352M18.1475 3.60352L15.7475 6.00352M2.14746 11.2035H4.54746M18.1475 11.2035H15.7475M3.34746 18.0035L5.74746 15.6035M16.9475 18.0035L14.5475 15.6035M10.1475 17.2035V6.00352M10.1475 17.2035C8.51706 17.2035 7.34826 16.7171 6.51546 16.0195M10.1475 17.2035C11.7919 17.2035 12.9671 16.7119 13.8011 16.0091"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.3473 5.33711C13.3473 3.49631 11.9145 2.00391 10.1473 2.00391C8.38007 2.00391 6.94727 3.49631 6.94727 5.33711V6.00391H13.3473V5.33711Z"
        fill="#555555"
        stroke="white"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </mask>
    <g mask="url(#mask0_8006_4237)">
      <path
        d="M0.548584 0.400391H19.7486V19.6004H0.548584V0.400391Z"
        fill="white"
      />
    </g>
  </svg>
);

export default BugIcon;
