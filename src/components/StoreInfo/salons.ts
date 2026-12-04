import { karuselContact, mandarinContact } from "@/data/salonContacts";

export const salons = [
  {
    ...mandarinContact,
    id: "salon-1",
    label: "Речицкий проспект, 5В",
    entrance: "1-й этаж, вдоль «5 элемента». Вывеска «Стальная Линия».",
    parking: "Бесплатная, у входа",
    map: {
      embedUrl:
        "https://yandex.by/map-widget/v1/?ll=30.961447%2C52.417057&mode=search&oid=170011467189&ol=biz&z=17",
      stops: [
        {
          label: "ОАО Гомельоблавтотранс",
          href: "https://yandex.by/maps/155/gomel/stops/1543300219/?ll=30.962364%2C52.416596&tab=overview&z=15.94",
        },
        {
          label: "Администрация Советского района",
          href: "https://yandex.by/maps/155/gomel/stops/1543300184/?indoorLevel=1&ll=30.962430%2C52.416405&tab=overview&z=17.34",
        },
      ],
      parkingHref:
        "https://yandex.by/maps/155/gomel/?indoorLevel=1&ll=30.961317%2C52.416821&mode=poi&poi%5Bpoint%5D=30.960396%2C52.417185&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D224043674361&z=18.54",
    },
  },
  {
    ...karuselContact,
    id: "salon-2",
    label: "Советская, 149",
    entrance: "По основному проходу ТЦ до вывески «Стальная Линия».",
    parking: "Бесплатная, у входа",
    map: {
      embedUrl:
        "https://yandex.by/map-widget/v1/?ll=30.982409%2C52.469676&mode=search&oid=24992125565&ol=biz&z=17",
      stops: [
        {
          label: "Торговый центр Ома",
          href: "https://yandex.by/maps/155/gomel/stops/4311019858/?indoorLevel=1&ll=30.983700%2C52.470252&tab=overview&z=16.8",
        },
        {
          label: "Завод Электроаппаратура",
          href: "https://yandex.by/maps/155/gomel/stops/1543300057/?indoorLevel=1&ll=30.983700%2C52.470252&tab=overview&z=16.8",
        },
      ],
      parkingHref:
        "https://yandex.by/maps/155/gomel/?indoorLevel=1&ll=30.983680%2C52.469197&mode=poi&poi%5Bpoint%5D=30.983361%2C52.469489&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D160196011839&z=18.69",
    },
  },
];

export const openingHours = [
  { days: "Пн–Сб", opens: 10, closes: 20 },
  { days: "Вс", opens: 11, closes: 19 },
] as const;

const gomelTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Minsk",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function getStoreStatus(now: Date) {
  const parts = gomelTime.formatToParts(now);
  const isSunday = parts.some(
    ({ type, value }) => type === "weekday" && value === "Sun",
  );
  const hour = Number(parts.find(({ type }) => type === "hour")?.value);
  const minute = Number(parts.find(({ type }) => type === "minute")?.value);
  const minutes = hour * 60 + minute;
  const { opens, closes } = openingHours[isSunday ? 1 : 0];
  const closingTime = closes * 60;

  if (minutes < opens * 60 || minutes >= closingTime) {
    return { label: "Сейчас закрыто", color: "red.7" };
  }

  if (closingTime - minutes <= 30) {
    return { label: `Скоро закрывается · до ${closes}:00`, color: "orange.8" };
  }

  return { label: `Сейчас открыто · до ${closes}:00`, color: "green.8" };
}
