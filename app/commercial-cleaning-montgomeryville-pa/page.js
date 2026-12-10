import AreaPage, { areaMetadata } from "../_areas/AreaPage";

export const metadata = areaMetadata("montgomeryville");

export default function Page() {
  return <AreaPage town="montgomeryville" />;
}
