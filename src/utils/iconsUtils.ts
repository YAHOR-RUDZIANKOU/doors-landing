import { Send } from "lucide-react";
import { createElement } from "react";
import { karuselContact } from "@/data/salonContacts";

const svgProps = {
  viewBox: "0 0 24 24",
  width: 16,
  height: 16,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  "aria-hidden": true,
};

const messengerNumber = karuselContact.tel.slice(1);
const messengerSvgProps = {
  ...svgProps,
  width: 20,
  height: 20,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const socialLinks = [
  { label: "Telegram", href: "", icon: createElement(Send, { size: 16, "aria-hidden": true }) },
  {
    label: "Instagram",
    href: "https://www.instagram.com/dveri_gomel_sl/",
    target: "_blank",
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
    href: `https://wa.me/${messengerNumber}`,
    target: "_blank",
    icon: createElement(
      "svg",
      messengerSvgProps,
      createElement("path", { d: "M4.5 17A9 9 0 1 1 8 20l-5 1Z" }),
      createElement("path", {
        d: "m9 8 1.3 2.2-1 1a6 6 0 0 0 3.5 3.5l1-1L16 15a1.5 1.5 0 0 1-1.5 1.5 8 8 0 0 1-7-7A1.5 1.5 0 0 1 9 8Z",
      }),
    ),
  },
  {
    label: "Viber",
    href: "/api/viber-redirect",
    target: "_blank",
    icon: createElement(
      "svg",
      messengerSvgProps,
      createElement("path", {
        d: "M7 18H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-4 4Z",
      }),
      createElement("path", {
        d: "m8.5 8 1.5 2-1 1a5 5 0 0 0 2.5 2.5l1-1 2 1.5a1 1 0 0 1-1 1 6 6 0 0 1-6-6 1 1 0 0 1 1-1Z",
      }),
      createElement("path", { d: "M14 7a4 4 0 0 1 4 4m-4-1.5a1.5 1.5 0 0 1 1.5 1.5" }),
    ),
  },
];
