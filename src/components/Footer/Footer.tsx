import ContactButton from "@/components/ContactButton/ContactButton";
import LogoIcon from "@/components/LogoIcon/LogoIcon";
import { karuselContact, mandarinContact } from "@/data/salonContacts";
import { ROUTES } from "@/navigation";
import {
  Box,
  Container,
  Divider,
  Flex,
  Group,
  Link,
  Stack,
  Text,
} from "@/ui-kit";
import { socialLinks } from "@/utils/iconsUtils";
import classes from "./Footer.module.css";

const catalogLinks = [
  { label: "Входные в квартиру", href: ROUTES.catalogApartment },
  { label: "Входные в дом", href: ROUTES.catalogHouse },
  { label: "Межкомнатные", href: ROUTES.catalogInterior },
];

const contacts = [mandarinContact, karuselContact];

const Footer = () => {
  return (
    <Box component="footer" bg="ink.9" pt={60} pb={28}>
      <Container px={{ base: "md", xl: 0 }}>
        <Flex
          className={classes.columns}
          display={{ base: "grid", lg: "flex" }}
          gap="xl"
          justify={{ lg: "space-between" }}
        >
          <Stack gap="sm" align="flex-start" maw={{ lg: 280 }}>
            <Link href={`${ROUTES.home}#top`} tone="inverse" fw={700}>
              <Group gap="xs" wrap="nowrap">
                <LogoIcon />
                СТАЛЬНАЯ ЛИНИЯ
              </Group>
            </Link>
            <Text tone="inverseMuted" fz="sm">
              Входные стальные и межкомнатные двери под ваш размер. Производство и
              салон в Гомеле.
            </Text>
          </Stack>

          <Stack component="nav" aria-label="Каталог" gap="sm" align="flex-start">
            <Text tone="inverseMuted" fz="xs">
              Каталог
            </Text>
            {catalogLinks.map(({ label, href }) => (
              <Box
                key={label}
                component="a"
                href={href}
                c="white"
                fz="sm"
                style={{ textDecoration: "none" }}
              >
                {label}
              </Box>
            ))}
          </Stack>

          <Stack className={classes.company} gap="sm" align="flex-start">
            <Text tone="inverseMuted" fz="xs">
              Компания
            </Text>
            <ContactButton title="Как заказать" variant="text" />
            <Link href={ROUTES.contacts} tone="inverse" fz="sm">
              Контакты и салон
            </Link>
          </Stack>

          <Stack gap="sm" align="flex-start">
            <Text tone="inverseMuted" fz="xs">
              Салоны
            </Text>
            <Stack gap={4}>
              {contacts.map(({ address, store }) => (
                <Text key={address} tone="inverse" fz="sm">
                  {address}, {store}
                </Text>
              ))}
            </Stack>
            <Text tone="inverseMuted" fz="sm">
              Пн–Сб 9:00–20:00
              <br />
              Вс 10:00–17:00
            </Text>
            <Stack gap={4}>
              {contacts.map(({ phone, tel }) => (
                <Link key={tel} href={`tel:${tel}`} tone="inverse" fw={600}>
                  {phone}
                </Link>
              ))}
            </Stack>
            <Group gap="xs">
              {socialLinks.map(({ label, href, target, icon }) => (
                <Box
                  key={label}
                  component="a"
                  href={href || undefined}
                  target={target}
                  rel={target ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className={classes.socialLink}
                >
                  {icon}
                </Box>
              ))}
            </Group>
            <ContactButton title="Связаться со специалистом" variant="primary" />
          </Stack>
        </Flex>

        <Divider color="ink.8" mt={44} mb="lg" />
        <Group justify="space-between" gap="xs">
          <Text tone="inverseMuted" fz="xs">
            © 2026 ООО «ТопДорс» · УНП 491706978
          </Text>
          <Text tone="inverse" fz="xs">
            Политика конфиденциальности
          </Text>
        </Group>
      </Container>
    </Box>
  );
};

export default Footer;
