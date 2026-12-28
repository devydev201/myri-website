import BillingGuide, { guideMetadata } from "../../components/BillingGuide";

const slug = "chirotouch-billing-services";
export const metadata = guideMetadata(slug);

export default function Page() {
  return <BillingGuide slug={slug} />;
}
