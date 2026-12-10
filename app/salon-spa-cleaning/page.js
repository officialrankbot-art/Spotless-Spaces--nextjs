import IndustryPage, { industryMetadata } from "../_industry/IndustryPage";

export const metadata = industryMetadata("salon");

export default function Page() {
  return <IndustryPage industry="salon" />;
}
