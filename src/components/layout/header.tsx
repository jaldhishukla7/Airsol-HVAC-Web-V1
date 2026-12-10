import { HeaderClient } from "@/components/layout/header-client";

/** Server header mounting the interactive client navigation shell without serializing nav metadata. */
export function Header() {
  return <HeaderClient />;
}
