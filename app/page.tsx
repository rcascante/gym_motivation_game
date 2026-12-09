import { Experience } from "@/components/Experience";
import { siteConfig } from "@/lib/config";

export default function Page() {
  return <Experience ownerName={siteConfig.ownerName} privacyContact={siteConfig.privacyContact} />;
}
