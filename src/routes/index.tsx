import { createFileRoute } from "@tanstack/solid-router";

import { HeroSection } from "#/components/hero-section";

export const Route = createFileRoute("/")({
  component: Home,
  loader: async ({ context: { queryClient, orpcClient } }) => {
    await queryClient.ensureQueryData(orpcClient.profile.get.queryOptions());
  },
});

function Home() {
  return (
    <div>
      <HeroSection />
    </div>
  );
}
