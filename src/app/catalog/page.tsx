import { Box } from "@/ui-kit";
import CatalogPage from "@/components/CatalogPage/CatalogPage";
import { entranceFilters, interiorFilters } from "@/data/dataFilters";

const Catalog = async ({ searchParams }: PageProps<"/catalog">) => {
  const { type: requestedType, subtype: requestedSubtype } = await searchParams;
  const filters = requestedType === "interior" ? interiorFilters : entranceFilters;
  const { type, subtype } =
    filters.find((filter) => filter.subtype === requestedSubtype) ?? filters[0];

  return (
    <Box component="main">
      <CatalogPage key={`${type}:${subtype}`} initialFilter={{ type, subtype }} />
    </Box>
  );
};

export default Catalog;
