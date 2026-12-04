import { Box, Group, Stack, Text } from "@/ui-kit";
import { socialLinks } from "@/utils/iconsUtils";
import classes from "./LocationInfo.module.css";

export type Salon = {
  id: string;
  label: string;
  address: string;
  hours: string;
  parking: string;
  phone: string;
  mapEmbedUrl: string;
};

const SalonDetails = ({ salon }: { salon: Salon }) => (
  <Stack gap="md" flex={1}>
    <Group align="flex-start" justify="space-between" gap="md">
      <Stack gap={4} w="100%" maw={224}>
        <Text tone="inverseMuted" fz="xs">
          Адрес
        </Text>
        <Text tone="inverse" fz="sm" lh={1.25} style={{ whiteSpace: "pre-line" }}>
          {salon.address}
        </Text>
      </Stack>
      <Stack gap={4}>
        <Text tone="inverseMuted" fz="xs">
          График
        </Text>
        <Text tone="inverse" fz="sm" style={{ whiteSpace: "pre-line" }}>
          {salon.hours}
        </Text>
      </Stack>
      <Stack gap={4}>
        <Text tone="inverseMuted" fz="xs">
          Парковка
        </Text>
        <Text tone="inverse" fz="sm">
          {salon.parking}
        </Text>
      </Stack>
    </Group>

    <Stack gap={4}>
      <Text tone="inverseMuted" fz="xs">
        Телефон
      </Text>
      <Text tone="inverse" ff="monospace" fw={700}>
        {salon.phone}
      </Text>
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

    <Box className={classes.map}>
      {salon.mapEmbedUrl ? (
        <iframe
          className={classes.mapFrame}
          src={salon.mapEmbedUrl}
          title={`Яндекс Карты — ${salon.label}`}
          loading="lazy"
        />
      ) : (
        <Box className={classes.mapPlaceholder} aria-hidden="true" />
      )}
    </Box>
  </Stack>
);

export default SalonDetails;
