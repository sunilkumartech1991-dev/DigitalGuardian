import type { Metadata } from "next";
import { ScamModePageContent } from "@/components/ScamModePageContent";

export const metadata: Metadata = {
  title: "Scam Mode — STOP | Digital Guardian",
  description:
    "Emergency help if you think you are in a scam. Do not pay, share OTP, or install remote-access apps. Call 1930 or report at cybercrime.gov.in.",
  robots: { index: true, follow: true },
};

export default function ScamModePage() {
  return <ScamModePageContent />;
}
