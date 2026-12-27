import BillingGuide, { guideMetadata } from "../../components/BillingGuide";

const slug = "chiropractic-denial-management";
export const metadata = guideMetadata(slug);

export default function Page() {
  return <BillingGuide slug={slug} />;
}
