import IndustryPage, { industryMetadata } from "../_industry/IndustryPage";

export const metadata = industryMetadata("vet");

export default function Page() {
  return <IndustryPage industry="vet" />;
}
