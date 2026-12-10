import IndustryPage, { industryMetadata } from "../_industry/IndustryPage";

export const metadata = industryMetadata("school");

export default function Page() {
  return <IndustryPage industry="school" />;
}
