import BillingGuide, { guideMetadata } from "../../components/BillingGuide";

const slug = "jane-app-billing-services";
export const metadata = guideMetadata(slug);

export default function Page() {
  return <BillingGuide slug={slug} />;
}
