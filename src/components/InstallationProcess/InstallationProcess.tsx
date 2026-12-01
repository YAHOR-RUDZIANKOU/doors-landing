import { Box, Container, Divider, Group, Stack, Text, Title } from "@/ui-kit";

const steps = [
  {
    title: "Заявка",
    description:
      "На сайте или по телефону. Перезвоним и согласуем время замера.",
    duration: "В день заявки",
  },
  {
    title: "Замер",
    description:
      "Замерщик приезжает с образцами отделок и снимает размеры проёма.",
    duration: "1–2 дня",
  },
  {
    title: "Проект",
    description:
      "Чертёж с размерами, отделкой и замками. Фиксируем цену в договоре.",
    duration: "1 день",
  },
  {
    title: "Производство",
    description: "Делаем дверь под ваш проём на своём производстве.",
    duration: "От 14 дней",
  },
  {
    title: "Монтаж",
    description: "Ставим дверь, регулируем замки, убираем за собой.",
    duration: "1 день",
  },
];

const InstallationProcess = () => {
  return (
    <Box
      component="section"
      bg="ink.9"
      py={80}
      aria-labelledby="installation-process-heading"
    >
      <Container>
        <Stack gap="xl">
          <Title order={2} id="installation-process-heading" tone="inverse">
            От заявки до монтажа — около трёх недель
          </Title>

          <Group
            component="ol"
            align="flex-start"
            gap="lg"
            m={0}
            p={0}
            style={{ listStyle: "none" }}
          >
            {steps.map(({ title, description, duration }, index) => (
              <Stack component="li" key={title} gap="xs" flex="1 1 10rem">
                <Group gap="xs" wrap="nowrap">
                  <Box
                    component="span"
                    c="brand.5"
                    ff="monospace"
                    fz="xs"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Box>
                  <Divider color="ink.8" flex={1} />
                </Group>

                <Title order={3} tone="inverse">
                  {title}
                </Title>
                <Text tone="inverseMuted" fz="sm">
                  {description}
                </Text>
                <Text tone="inverseMuted" fz="xs">
                  {duration}
                </Text>
              </Stack>
            ))}
          </Group>
        </Stack>
      </Container>
    </Box>
  );
};

export default InstallationProcess;
