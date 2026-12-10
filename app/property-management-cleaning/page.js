import IndustryPage, { industryMetadata } from "../_industry/IndustryPage";

export const metadata = industryMetadata("property");

export default function Page() {
  return <IndustryPage industry="property" />;
}
