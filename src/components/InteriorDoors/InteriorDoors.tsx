import DoorCard from "@/components/DoorCard/DoorCard";
import { allDoors } from "@/data/data";
import { ROUTES } from "@/navigation";
import {
  Container,
  Group,
  Link,
  Section,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@/ui-kit";
import { getWordForm } from "@/utils/doorUtils";

const InteriorDoors = () => {
  const doors = allDoors.filter((door) => door.kind === "interior");
  const count = doors.length;
  const minPrice = Math.min(...doors.map((door) => door.priceFrom));

  return (
    <Section aria-labelledby="interior-doors-heading">
      <Container>
        <Stack>
          <Title order={2} id="interior-doors-heading">
            Межкомнатные — в тон входной
          </Title>

          <Group justify="space-between" align="flex-start" gap="sm">
            <Text tone="muted" fz="sm" maw={680}>
              МДФ на каркасе из массива или массив дуба. Распашные, раздвижные и
              скрытые — рисунок и цвет в пару ко входной.
            </Text>
            <Text tone="muted" fz="sm" maw={280}>
              Дизайн выбирается из готовых вариантов, размер — любой.
              {count > 0 &&
                ` Комплект с коробкой и наличниками — от ${minPrice.toLocaleString("ru-RU")} BYN.`}
            </Text>
          </Group>

          <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }}>
            {doors.slice(0, 4).map((door) => (
              <DoorCard key={door.id} door={door} />
            ))}
          </SimpleGrid>

          <Link href={ROUTES.catalogInterior} tone="accent" fz="lg" fw={600}>
            Все межкомнатные — {count}{" "}
            {getWordForm(count, ["модель", "модели", "моделей"])} →
          </Link>
        </Stack>
      </Container>
    </Section>
  );
};

export default InteriorDoors;
