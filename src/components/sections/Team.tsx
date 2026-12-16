import { team } from "@/data/team";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TeamCarousel } from "./TeamCarousel";

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="overflow-hidden py-[70px] md:py-[100px] lg:py-[120px] xl:py-[150px]"
    >
      <div className="container-site">
        <div className="mb-[35px] grid items-end gap-x-7.5 sm:mb-[45px] md:grid-cols-12">
          <SectionHeading id="team-title" subtitle="Our team members" className="md:col-span-8">
            We blend creativity &amp; innovation to future-proof your spaces and{" "}
            <em className="ml-0">communities.</em>
          </SectionHeading>
          <div
            data-fade="right"
            data-delay="0.1"
            data-ease="bounce"
            className="flex pt-5 md:col-span-4 md:justify-end md:pt-0"
          >
            <Button href="#contact" variant="outline">
              Talk to our team
            </Button>
          </div>
        </div>

        <TeamCarousel members={team} />
      </div>
    </section>
  );
}
