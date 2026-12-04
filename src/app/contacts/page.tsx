import sliderClasses from "@/components/DoorsSlider/DoorsSlider.module.css";
import { PAGE_TITLES, ROUTES } from "@/navigation";
import {
  Box,
  Breadcrumbs,
  Container,
  Link,
  Stack,
  Text,
  Title,
} from "@/ui-kit";
import StoreInfo from "@/components/StoreInfo/StoreInfo";

const Contacts = () => {
  return (
    <Box component="main">
      <Box
        component="section"
        aria-labelledby="contacts-heading"
        className={sliderClasses.section}
        mt={80}
        pt={24}
        pb={40}
      >
        <Container px={{ base: "md", xl: 0 }}>
          <Stack gap="sm" align="flex-start">
            <Breadcrumbs aria-label="Хлебные крошки" fz="sm">
              <Link href={ROUTES.home} tone="inverseMuted">
                {PAGE_TITLES.home}
              </Link>
              <Text span inherit tone="inverse" aria-current="page">
                Контакты и салон
              </Text>
            </Breadcrumbs>

            <Title id="contacts-heading" order={1} tone="inverse">
              Салон в Гомеле
            </Title>

            <Text tone="inverseMuted" fz="lg" maw={680}>
              Образцы всех серий, живые замки и отделки. Приходите без записи
              или оставьте заявку — специалист перезвонит.
            </Text>
          </Stack>
        </Container>
      </Box>
      <StoreInfo />
    </Box>
  );
};

export default Contacts;
