import { Game } from "@/components/Game";
import { siteConfig } from "@/lib/config";

export default function Page() {
  return <Game ownerName={siteConfig.ownerName} privacyContact={siteConfig.privacyContact} />;
}
