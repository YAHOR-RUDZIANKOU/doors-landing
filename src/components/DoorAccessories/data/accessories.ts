import { LockKeyhole, Mail, NotebookText, PanelLeft, PanelsTopLeft } from "lucide-react";
import { createElement } from "react";

const iconProps = { size: 16, strokeWidth: 1.75, "aria-hidden": true };

export const accessories = [
  {
    title: "Замки — от механических до умных",
    subtitle:
      "Сувальдные и цилиндровые 3–4 класса, электромеханические, умные: отпечаток пальца, код, телефон.",
    icon: createElement(LockKeyhole, iconProps),
  },
  {
    title: "Ручки-рейлинги",
    subtitle:
      "Механическое открывание или сенсорное: коснулись ручки — дверь открыта.",
    icon: createElement(
      "svg",
      {
        viewBox: "0 0 24 24",
        width: 16,
        height: 16,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.75,
        strokeLinecap: "round",
        "aria-hidden": true,
      },
      createElement("path", { d: "M8 3v18M16 3v18M8 8h8m-8 8h8" }),
    ),
  },
  {
    title: "Любой размер и дизайн",
    subtitle:
      "Нестандартный проём, двустворчатая дверь, свой рисунок фрезеровки и цвет.",
    icon: createElement(PanelLeft, iconProps),
  },
  {
    title: "Фальш-панели МДФ на стену",
    subtitle:
      "Обшиваем стену вокруг двери в тон полотну — дверь становится частью стены.",
    icon: createElement(PanelsTopLeft, iconProps),
  },
  {
    title: "Номер и отбойники",
    subtitle:
      "Номер квартиры на полотне, отбойники, чтобы ручка не била в стену.",
    icon: createElement(NotebookText, iconProps),
  },
  {
    title: "Почтовый ящик и молоток",
    subtitle:
      "Декоративная имитация почтового ящика и дверной молоток — для частного дома.",
    icon: createElement(Mail, iconProps),
  },
];
