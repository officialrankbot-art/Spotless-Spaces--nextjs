import IndustryPage, { industryMetadata } from "../_industry/IndustryPage";

export const metadata = industryMetadata("church");

export default function Page() {
  return <IndustryPage industry="church" />;
}
