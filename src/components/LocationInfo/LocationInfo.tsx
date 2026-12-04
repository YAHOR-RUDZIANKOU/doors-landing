"use client";

import { useState } from "react";
import Form from "@/components/ConsultationForm/Form";
import { karuselContact, mandarinContact } from "@/data/salonContacts";
import {
  Box,
  Card,
  Container,
  SegmentedControl,
  Stack,
  Text,
  Title,
} from "@/ui-kit";
import SalonDetails, { type Salon } from "./SalonDetails";
import classes from "./LocationInfo.module.css";

const salons: Salon[] = [
  {
    id: "salon-1",
    label: "Речицкий проспект, 5В",
    address: `${mandarinContact.address}\n${mandarinContact.store}`,
    hours: "Пн–Сб 10:00–20:00\nВс 11:00–19:00",
    phone: mandarinContact.phone,
    parking: "Бесплатная, у входа",
    mapEmbedUrl:
      "https://yandex.by/map-widget/v1/?ll=30.961447%2C52.417057&mode=search&oid=170011467189&ol=biz&z=13",
  },
  {
    id: "salon-2",
    label: "Советская, 149",
    address: `${karuselContact.address}\n${karuselContact.store}`,
    hours: "Пн–Сб 10:00–20:00\nВс 11:00–19:00",
    phone: karuselContact.phone,
    parking: "Бесплатная, у входа",
    mapEmbedUrl:
      "https://yandex.by/map-widget/v1/?ll=30.982409%2C52.469676&mode=search&oid=24992125565&ol=biz&z=16",
  },
];

const LocationInfo = () => {
  const [selectedId, setSelectedId] = useState(salons[0].id);
  const selectedSalon = salons.find(({ id }) => id === selectedId) ?? salons[0];

  return (
    <Box
      component="section"
      bg="ink.9"
      py={80}
      aria-labelledby="location-heading"
    >
      <Container>
        <Box display="grid" className={classes.columns}>
          <Stack gap="md" miw={0}>
            <Stack gap="xs">
              <Title order={2} id="location-heading" tone="inverse">
                Посмотрите двери вживую
              </Title>
              <Text tone="inverseMuted" fz="sm">
                В салоне стоят образцы всех серий: можно открыть, послушать, как
                работают замки, и сравнить отделки.
              </Text>
            </Stack>

            <Box>
              <SegmentedControl
                aria-label="Выбрать салон"
                radius="lg"
                color="brand.5"
                autoContrast
                value={selectedId}
                onChange={setSelectedId}
                data={salons.map(({ id, label }) => ({ value: id, label }))}
              />
            </Box>

            <SalonDetails salon={selectedSalon} />
          </Stack>

          <Card bg="white" radius="sm" p="lg">
            <Stack gap="sm">
              <Title order={3} size="h2">
                Связаться со специалистом
              </Title>
              <Form />
            </Stack>
          </Card>
        </Box>
      </Container>
    </Box>
  );
};

export default LocationInfo;
