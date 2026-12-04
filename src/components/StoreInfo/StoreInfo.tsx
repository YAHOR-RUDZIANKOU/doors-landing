"use client";

import { useEffect, useState } from "react";
import Form from "@/components/ConsultationForm/Form";
import {
  Box,
  Card,
  Container,
  Group,
  Link,
  Section,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@/ui-kit";
import { socialLinks } from "@/utils/iconsUtils";
import { getStoreStatus, openingHours, salons } from "./salons";
import classes from "./StoreInfo.module.css";

const salonOptions = salons.map(({ id, label }) => ({ value: id, label }));

const StoreInfo = () => {
  const [selectedId, setSelectedId] = useState(salons[0].id);
  const [status, setStatus] = useState<ReturnType<typeof getStoreStatus>>();
  const salon = salons.find(({ id }) => id === selectedId) ?? salons[0];

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const updateStatus = () => {
      const now = new Date();
      setStatus(getStoreStatus(now));
      timer = setTimeout(updateStatus, 60_000 - (now.getTime() % 60_000));
    };

    updateStatus();
    return () => clearTimeout(timer);
  }, []);

  return (
    <Section tone="subtle" py={40} aria-label="Контакты салонов">
      <Container px={{ base: "md", xl: 0 }}>
        <Box display="grid" className={classes.columns}>
          <Stack gap="md" miw={0}>
            <Card bg="white" radius="sm" p="lg" withBorder>
              <Stack gap="lg">
                <Box maw="100%" mr="auto">
                  <SegmentedControl
                    aria-label="Выбрать салон"
                    p={6}
                    radius="lg"
                    color="brand.5"
                    autoContrast
                    value={selectedId}
                    onChange={setSelectedId}
                    data={salonOptions}
                    classNames={{ label: classes.salonOption }}
                  />
                </Box>

                <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="lg">
                  <Stack gap={4}>
                    <Text tone="muted" fz="xs">Адрес</Text>
                    <Text fw={700} fz="sm">
                      {salon.address}<br />
                      {salon.store}
                    </Text>
                    <Text tone="muted" fz="xs">{salon.entrance}</Text>
                  </Stack>

                  <Stack gap={4}>
                    <Text tone="muted" fz="xs">Телефон</Text>
                    <Link href={`tel:${salon.tel}`} ff="monospace" fw={700}>
                      {salon.phone}
                    </Link>
                    <Text tone="muted" fz="xs">Звонки с 10:00 до 20:00</Text>
                  </Stack>
                </SimpleGrid>

                <Stack gap={4}>
                  <Text tone="muted" fz="xs">Напишите нам</Text>
                  <Group gap="xs">
                    {socialLinks.map(({ label, href, target, icon }) => (
                      <Box
                        key={label}
                        component="a"
                        href={href || undefined}
                        target={target}
                        rel={target ? "noopener noreferrer" : undefined}
                        className={classes.socialLink}
                      >
                        {icon}
                        {label}
                      </Box>
                    ))}
                  </Group>
                </Stack>

                <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="lg">
                  <Stack gap={4}>
                    <Text tone="muted" fz="xs">График</Text>
                    <Group gap={6} mih={18}>
                      {status && (
                        <>
                          <Box aria-hidden="true" bg={status.color} w={6} h={6} style={{ borderRadius: "50%" }} />
                          <Text fz="xs" fw={600}>{status.label}</Text>
                        </>
                      )}
                    </Group>
                    {openingHours.map(({ days, opens, closes }) => (
                      <Group key={days} gap="sm" fz="sm">
                        <Text span inherit w={44}>{days}</Text>
                        <Text span inherit ff="monospace">{opens}:00–{closes}:00</Text>
                      </Group>
                    ))}
                  </Stack>

                  <Stack gap={4}>
                    <Text tone="muted" fz="xs">Парковка</Text>
                    <Text fz="sm">{salon.parking}</Text>
                  </Stack>
                </SimpleGrid>
              </Stack>
            </Card>

            {salon.map && (
              <Card p={0} radius="sm" withBorder>
                <iframe
                  className={classes.mapFrame}
                  src={salon.map.embedUrl}
                  title={`Яндекс Карты — ${salon.store}`}
                  loading="lazy"
                />
                <Group gap="md" p="sm">
                  <Group gap="xs">
                    <Text tone="muted" fz="xs" fw={600}>Остановки</Text>
                    {salon.map.stops.map(({ label, href }) => (
                      <Link
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        tone="accent"
                        fz="xs"
                      >
                        {label}
                      </Link>
                    ))}
                  </Group>
                  <Link
                    href={salon.map.parkingHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    tone="accent"
                    fz="xs"
                  >
                    Парковка
                  </Link>
                </Group>
              </Card>
            )}
          </Stack>

          <Card bg="white" radius="sm" p="lg" withBorder>
            <Stack gap="sm">
              <Title order={2} size="h3">
                Связаться со специалистом
              </Title>
              <Form />
            </Stack>
          </Card>
        </Box>
      </Container>
    </Section>
  );
};

export default StoreInfo;
