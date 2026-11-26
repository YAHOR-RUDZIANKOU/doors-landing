import type { Door } from "@/data/data";

const AUTO_ADVANCE_MS = 4_000;

export const companyFacts = [
  { value: "2009", label: "год основания, Гомель" },
  { value: "≈ 2 400", label: "дверей в год" },
  { value: "5 лет", label: "гарантия на полотно" },
  { value: "любой", label: "размер и дизайн — под заказ" },
];

export const formatPrice = (price: number) =>
  `от ${price.toLocaleString("ru-RU")} BYN`;

export const formatSlideNumber = (number: number) =>
  String(number).padStart(2, "0");

export const getSliderSpecs = (
  door: Door,
  specs: [string, string][],
): [string, string][] => {
  if (door.kind === "interior") {
    const material = door.material.trim().replace(/\s+/g, " ").toLowerCase();
    if (material !== "мдф на каркасе из массива") return specs;

    return specs.map((spec) =>
      spec[0] === "Материал" ? ["Материал", "МДФ"] : spec,
    );
  }

  const sheet = specs.find(([label]) => label === "Наружный лист");
  const noise = specs.find(([label]) => label === "Шумоизоляция");
  const highlights: [string, string][] = [];

  if (sheet) highlights.push(["Стальной лист", sheet[1]]);
  highlights.push(["Защита замков", `класс ${door.lockClass}`]);
  if (noise) highlights.push(noise);

  return highlights;
};

export const wrapSlideIndex = (index: number, count: number) =>
  ((index % count) + count) % count;

export const getSlideOffset = (index: number, activeIndex: number, count: number) => {
  const midpoint = Math.floor(count / 2);
  return wrapSlideIndex(index - activeIndex + midpoint, count) - midpoint;
};

export const scheduleAutoAdvance = (onAdvance: () => void) => {
  const timer = setTimeout(onAdvance, AUTO_ADVANCE_MS);
  return () => clearTimeout(timer);
};
