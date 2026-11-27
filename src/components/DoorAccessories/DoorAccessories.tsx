import ContactButton from "@/components/ContactButton/ContactButton";
import {
  Box,
  Card,
  Container,
  Group,
  Section,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@/ui-kit";
import { accessories } from "./data/accessories";

const DoorAccessories = () => {
  return (
    <Section
      tone="subtle"
      pt={80}
      aria-labelledby="door-accessories-heading"
      style={{ borderBlock: "1px solid var(--mantine-color-ink-2)" }}
    >
      <Container>
        <Stack gap="sm">
          <Title order={2} id="door-accessories-heading">
            Дополнения к двери
          </Title>

          <Group justify="space-between" gap="sm">
            <Text tone="muted" fz="sm">
              Всё ставим на производстве, а не докупаете отдельно.
            </Text>
            <ContactButton title="Обсудить со специалистом →" variant="text" />
          </Group>

          <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="sm" mt="sm">
            {accessories.map(({ title, subtitle, icon }) => (
              <Card key={title} variant="outlined" bg="white" radius="xs">
                <Stack gap="xs" align="flex-start">
                  <Box
                    display="grid"
                    w={36}
                    h={36}
                    bg="brand.0"
                    c="brand.8"
                    bdrs="xs"
                    style={{ placeItems: "center" }}
                  >
                    {icon}
                  </Box>
                  <Title order={3}>{title}</Title>
                  <Text tone="muted" fz="sm">
                    {subtitle}
                  </Text>
                </Stack>
              </Card>
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </Section>
  );
};

export default DoorAccessories;
