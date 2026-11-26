import { Send } from "lucide-react";
import { createElement } from "react";

const svgProps = {
  viewBox: "0 0 24 24",
  width: 16,
  height: 16,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
};

export const socialLinks = [
  { label: "Telegram", href: "", icon: createElement(Send, { size: 16 }) },
  {
    label: "Instagram",
    href: "",
    icon: createElement(
      "svg",
      svgProps,
      createElement("rect", { x: 3, y: 3, width: 18, height: 18, rx: 5 }),
      createElement("circle", { cx: 12, cy: 12, r: 4 }),
      createElement("circle", {
        cx: 17.5,
        cy: 6.5,
        r: 1,
        fill: "currentColor",
        stroke: "none",
      }),
    ),
  },
  {
    label: "WhatsApp",
    href: "",
    icon: createElement(
      "svg",
      { ...svgProps, strokeLinecap: "round", strokeLinejoin: "round" },
      createElement("path", { d: "M4.5 17a9 9 0 1 1 3.2 3L3 21Z" }),
      createElement("path", {
        d: "M8 8c0 4 4 8 8 8l1-2-3-1-1 1c-1.4-.7-2.3-1.6-3-3l1-1-1-3Z",
      }),
    ),
  },
  {
    label: "Viber",
    href: "",
    icon: createElement(
      "svg",
      { ...svgProps, strokeLinecap: "round", strokeLinejoin: "round" },
      createElement("path", {
        d: "M7 18H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-4 4Z",
      }),
      createElement("path", {
        d: "M8 8c0 4 4 7 7 7l1-2-2-1-1 1c-1.2-.5-2-1.3-2.5-2.5l1-1-1-2Z",
      }),
    ),
  },
];
