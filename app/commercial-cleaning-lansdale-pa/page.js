import AreaPage, { areaMetadata } from "../_areas/AreaPage";

export const metadata = areaMetadata("lansdale");

export default function Page() {
  return <AreaPage town="lansdale" />;
}
