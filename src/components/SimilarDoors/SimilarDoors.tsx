import DoorCard from "@/components/DoorCard/DoorCard";
import { allDoors, type Door } from "@/data/data";
import { ROUTES } from "@/navigation";
import { Container, Group, Link, Section, SimpleGrid, Stack, Title } from "@/ui-kit";
import { getSimilarDoors } from "@/utils/doorUtils";

type SimilarDoorsProps = {
  currentDoor: Door;
};

const SimilarDoors = ({ currentDoor }: SimilarDoorsProps) => {
  const doors = getSimilarDoors(currentDoor, allDoors);

  if (doors.length === 0) return null;

  return (
    <Section tone="subtle" aria-labelledby="similar-doors-heading">
      <Container>
        <Stack>
          <Group justify="space-between">
            <Title id="similar-doors-heading" order={2}>
              Похожие модели
            </Title>
            <Link href={ROUTES.catalog} tone="accent" fz="sm" fw={600}>
              Весь каталог →
            </Link>
          </Group>

          <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }}>
            {doors.map((door) => (
              <DoorCard key={door.id} door={door} />
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </Section>
  );
};

export default SimilarDoors;
