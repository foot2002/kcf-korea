import { createFileRoute } from "@tanstack/react-router";

import { GuardCampaignView } from "@/components/privacy/GuardCampaignView";
import { PrivacySubPageHeader } from "@/components/privacy/PrivacySubPageHeader";
import { SUBPAGE_VISUALS } from "@/components/site/subpage-visuals";
import { GUARD_PAGE } from "@/data/sure-guard";

export const Route = createFileRoute("/privacy-center/rights/")({
  head: () => ({
    meta: [
      { title: GUARD_PAGE.metaTitle },
      { name: "description", content: GUARD_PAGE.lead },
    ],
  }),
  component: function RightsPage() {
    return (
      <>
        <PrivacySubPageHeader title={GUARD_PAGE.title} description={GUARD_PAGE.lead} eyebrow={GUARD_PAGE.eyebrow} badge={GUARD_PAGE.badge} visual={SUBPAGE_VISUALS.rights} />
        <GuardCampaignView />
      </>
    );
  },
});
