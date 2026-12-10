import AreaPage, { areaMetadata } from "../_areas/AreaPage";

export const metadata = areaMetadata("king-of-prussia");

export default function Page() {
  return <AreaPage town="king-of-prussia" />;
}
