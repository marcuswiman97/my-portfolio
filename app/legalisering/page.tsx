import type { Metadata } from "next";
import { ProjectLayout } from "@/components/project-layout";

const title = "Legalisering.se | Marcus Wiman";
const description =
  "Freelance UX/product design for Legalisering.se at Alla Visum i Sverige AB, connecting research, business logic and interactive frontend prototyping.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
  twitter: { title, description },
};

export default function LegaliseringPage() {
  return (
    <ProjectLayout
      title="Legalisering.se"
      status="Freelance · Part-time · September–December 2026 · Prototype stage"
      description="UX and product design for the redesign of Legalisering.se at Alla Visum i Sverige AB."
    >
      <section className="max-w-[46rem]">
        <h2 className="mb-3 text-2xl font-semibold tracking-[-0.025em] text-foreground">
          The problem
        </h2>
        <p>
          Customers need to understand which service applies to their documents,
          what it costs, and how to proceed. The design challenge is to make
          these decisions easier through a clearer digital customer journey.
        </p>
      </section>
      <section className="max-w-[46rem]">
        <h2 className="mb-3 text-2xl font-semibold tracking-[-0.025em] text-foreground">
          My role
        </h2>
        <p>
          As UX/Product Designer (Freelance) at Alla Visum i Sverige AB, I
          worked on UX research, stakeholder collaboration, information
          architecture and interaction design.
        </p>
        <p className="mt-4">
          I translated complex business rules into conditional ordering flows
          and guided self-service experiences, with a mobile-first approach and
          accessibility in mind.
        </p>
      </section>
      <section className="max-w-[46rem]">
        <h2 className="mb-3 text-2xl font-semibold tracking-[-0.025em] text-foreground">
          Prototyping
        </h2>
        <p>
          Through frontend prototyping, I built functional, code-based
          prototypes to explore and refine the ordering experience with the
          client and developers. These supported design decisions during the
          assignment. The work presented here is a prototype.
        </p>
      </section>
      <section className="max-w-[46rem]">
        <h2 className="mb-3 text-2xl font-semibold tracking-[-0.025em] text-foreground">
          Project goal
        </h2>
        <p>
          The goals were to support self-service, improve online conversion and
          reduce unnecessary manual support.
        </p>
      </section>
    </ProjectLayout>
  );
}
