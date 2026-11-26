"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import ContactButton from "@/components/ContactButton/ContactButton";
import { allDoors } from "@/data/data";
import { getDoorRoute } from "@/navigation";
import {
  Box,
  Button,
  Container,
  Divider,
  Flex,
  Group,
  Image,
  Link,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@/ui-kit";
import { getSpecs } from "@/utils/doorUtils";
import {
  companyFacts,
  formatPrice,
  formatSlideNumber,
  getSlideOffset,
  getSliderSpecs,
  scheduleAutoAdvance,
  wrapSlideIndex,
} from "./sliderUtils";
import classes from "./DoorsSlider.module.css";

const DoorsSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDoor = allDoors[activeIndex];
  const doorType =
    activeDoor.kind === "entrance" ? "Входная дверь" : "Межкомнатная дверь";
  const activeSpecs = getSliderSpecs(activeDoor, getSpecs(activeDoor));
  const doorCount = allDoors.length;

  useEffect(() => {
    return scheduleAutoAdvance(() => {
      setActiveIndex((index) => wrapSlideIndex(index + 1, doorCount));
    });
  }, [activeIndex, doorCount]);

  const move = (direction: number) => {
    setActiveIndex((index) => wrapSlideIndex(index + direction, doorCount));
  };

  return (
    <Box
      component="section"
      aria-labelledby="doors-slider-heading"
      className={classes.section}
      mt={80}
      pt={48}
      pb="xl"
    >
      <Container px={{ base: "md", xl: 0 }}>
        <Flex
          direction={{ base: "column", md: "row" }}
          align={{ md: "center" }}
          gap="xl"
        >
          <Stack flex={{ md: 2 }} miw={0} gap="lg">
            <Box className={classes.stage}>
              {allDoors.map((door, index) => {
                const offset = getSlideOffset(index, activeIndex, doorCount);
                const distance = Math.abs(offset);
                if (distance > 4) return null;

                return (
                  <Box
                    key={door.id}
                    className={classes.slide}
                    style={{ "--slide-direction": Math.sign(offset) } as CSSProperties}
                    data-distance={distance}
                    aria-hidden={offset !== 0}
                  >
                    <Box pos="relative" flex={1} w="100%">
                      <Image
                        src={door.variants[0].outside.image}
                        alt={door.name}
                        fill
                        sizes="(max-width: 48em) 38vw, 240px"
                        loading={offset === 0 ? "eager" : "lazy"}
                      />
                    </Box>
                    <Text tone="inverse" fw={700} ta="center" mt={6} lh={1.15}>
                      {door.name}
                    </Text>
                    <Text tone="inverseMuted" fz="xs" ff="monospace">
                      {formatPrice(door.priceFrom)}
                    </Text>
                  </Box>
                );
              })}
            </Box>

            <Group justify="center" gap="sm" wrap="nowrap">
              <Button
                className={classes.arrow}
                type="button"
                aria-label="Предыдущая дверь"
                onClick={() => move(-1)}
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </Button>
              <Text tone="inverseMuted" fz="sm" ff="monospace" miw={65} ta="center">
                <Text span inherit tone="inverse" fw={700}>
                  {formatSlideNumber(activeIndex + 1)}
                </Text>
                {" / "}{formatSlideNumber(doorCount)}
              </Text>
              <Button
                className={classes.arrow}
                type="button"
                aria-label="Следующая дверь"
                onClick={() => move(1)}
              >
                <ChevronRight size={16} aria-hidden="true" />
              </Button>
            </Group>
          </Stack>

          <Stack flex={{ md: 1 }} miw={{ base: 0, md: 340 }} gap="md">
            <Stack gap="xs">
              <Title
                id="doors-slider-heading"
                order={1}
                tone="inverse"
                size="clamp(28px, 3vw, 38px)"
              >
                Стальные двери под ваш размер и дизайн
              </Title>
              <Text tone="inverseMuted">
                Делаем под заказ — входные и межкомнатные, по вашим размерам и
                дизайну. Модели ниже — ходовые примеры.
              </Text>
            </Stack>

            <Divider color="ink.8" />

            <Group justify="space-between" gap="xs">
              <Text tone="inverse" fw={700} fz="lg">
                {activeDoor.name}
              </Text>
              <Text tone="inverse" fw={700} ff="monospace">
                {formatPrice(activeDoor.priceFrom)}
              </Text>
            </Group>

            <SimpleGrid cols={3} spacing="xs" mih={52}>
              {activeSpecs.map(([label, value]) => (
                <Stack key={label} gap={2}>
                  <Text tone="inverse" fz="sm" fw={600}>
                    {value}
                  </Text>
                  <Text tone="inverseMuted" fz="xs">
                    {label}
                  </Text>
                </Stack>
              ))}
            </SimpleGrid>

            <Group className={classes.actions} gap="xs" wrap="nowrap">
              <Link
                href={getDoorRoute(activeDoor.id)}
                className={classes.detailsLink}
                tone="inverse"
                fz="sm"
                fw={600}
              >
                Подробнее
              </Link>
              <ContactButton
                title="Связаться со специалистом"
                variant="primary"
                requestText={`${doorType} «${activeDoor.name}»`}
              />
            </Group>
          </Stack>
        </Flex>

        <Divider color="ink.8" mt="xl" mb="md" />
        <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="md">
          {companyFacts.map(({ value, label }) => (
            <Stack key={label} gap={2}>
              <Text tone="inverse" fw={700} ff="monospace">
                {value}
              </Text>
              <Text tone="inverseMuted" fz="xs">
                {label}
              </Text>
            </Stack>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default DoorsSlider;
