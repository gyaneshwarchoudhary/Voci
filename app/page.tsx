import CompanionCard from "@/components/CompanionCard";
import CompanionsList from "@/components/CompanionsList";
import Cta from "@/components/CTA";
import {
  getAllCompanions,
  getRecentSessions,
} from "@/lib/actions/companion.actions";
import { getSubjectColor } from "@/lib/utils";
import { auth } from "@clerk/nextjs/server";
import React from "react";
import { recentSessions } from "@/constants";

const Page = async () => {
  const companions = await getAllCompanions({ limit: 3 });
  const { userId } = await auth();
  let recentSessionsCompanions;
  if (!userId) {
    recentSessionsCompanions = recentSessions;
  } else {
    recentSessionsCompanions = await getRecentSessions(userId, 10);
  }
  return (
    <main>
      <h1 className="">Popular Companion</h1>
      <section className="home-section">
        {companions.map((companion) => (
          <CompanionCard
            key={companion.id}
            color={getSubjectColor(companion.subject)}
            {...companion}
          />
        ))}
      </section>
      <section className="home-section">
        <CompanionsList
          title="Recently Completed Session"
          companions={recentSessionsCompanions}
          className="w-2/3 max-lg:w-full "
        />
        <Cta />
      </section>
    </main>
  );
};

export default Page;
