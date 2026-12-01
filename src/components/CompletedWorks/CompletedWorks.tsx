import {
  Box,
  Card,
  Container,
  Divider,
  Image,
  Section,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@/ui-kit";
import { works } from "./works";

const CompletedWorks = () => {
  return (
    <Section tone="subtle" aria-labelledby="completed-works-heading">
      <Container>
        <Stack gap="xl">
          <Title order={2} id="completed-works-heading">
            Двери, которые уже стоят в Гомеле
          </Title>

          <SimpleGrid cols={{ base: 1, xs: 2, md: 3 }} spacing="lg">
            {works.map(({ image, model, installation, district, size, date, review }) => (
              <Stack key={image} gap="lg">
                <Stack component="figure" gap="xs" m={0}>
                  <Box pos="relative" style={{ aspectRatio: "9 / 7" }}>
                    <Image
                      src={image}
                      alt={`Дверь «${model}»`}
                      fill
                      fit="cover"
                      sizes="(min-width: 62em) 400px, (min-width: 36em) 50vw, 100vw"
                    />
                  </Box>

                  <Stack component="figcaption" gap={2}>
                    <Text fz="sm" fw={700}>
                      {model} · {installation}
                    </Text>
                    <Text tone="muted" fz="xs">
                      {district} · {size} · {date}
                    </Text>
                  </Stack>
                </Stack>

                <Card variant="outlined" bg="white" radius="xs" p="lg" flex={1}>
                  <Stack gap="md" justify="space-between" h="100%">
                    <Box component="blockquote" m={0}>
                      <Text fz="sm">{review.text}</Text>
                    </Box>

                    <Stack gap="xs">
                      <Divider />
                      <Box>
                        <Text fz="sm" fw={700}>
                          {review.author}
                        </Text>
                        <Text tone="muted" fz="xs">
                          {district} · {model} · {review.date}
                        </Text>
                      </Box>
                    </Stack>
                  </Stack>
                </Card>
              </Stack>
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </Section>
  );
};

export default CompletedWorks;
