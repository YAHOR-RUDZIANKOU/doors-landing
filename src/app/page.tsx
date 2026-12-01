import { Box } from "@/ui-kit";
import DesignSelection from "@/components/DesignSelection/DesignSelection";
import PopularDoors from "@/components/PopularDoors/PopularDoors";
import DoorsSlider from "@/components/DoorsSlider/DoorsSlider";
import DoorAccessories from "@/components/DoorAccessories/DoorAccessories";
import InteriorDoors from "@/components/InteriorDoors/InteriorDoors";

export default function Home() {
  return (
    <Box component="main">
      <DoorsSlider />
      <DesignSelection />
      <DoorAccessories />
      <PopularDoors />
      <InteriorDoors />
    </Box>
  );
}
