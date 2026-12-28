import BillingGuide, { guideMetadata } from "../../components/BillingGuide";

const slug = "claim-md-billing";
export const metadata = guideMetadata(slug);

export default function Page() {
  return <BillingGuide slug={slug} />;
}
