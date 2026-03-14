import { Suspense } from "react";
import ValentineProposal from "@/components/ValentineProposal";

export default function Home() {
  return (
    <main>
      <Suspense fallback={<div className="min-h-screen romantic-gradient" />}>
        <ValentineProposal />
      </Suspense>
    </main>
  );
}
