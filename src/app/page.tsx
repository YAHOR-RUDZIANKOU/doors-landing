import { Box } from "@/ui-kit";
import DesignSelection from "@/components/DesignSelection/DesignSelection";
import PopularDoors from "@/components/PopularDoors/PopularDoors";
import DoorsSlider from "@/components/DoorsSlider/DoorsSlider";

export default function Home() {
  return (
    <Box component="main">
      <DoorsSlider/>
      <DesignSelection />
      <PopularDoors />
    </Box>
  );
}
