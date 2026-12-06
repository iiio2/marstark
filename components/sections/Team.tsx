import type { Dictionary } from "@/app/[lang]/dictionaries";
import SectionHeading from "@/components/SectionHeading";

type Props = {
  team: Dictionary["about"]["team"];
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

/** Fictional team. Initials instead of photos: no real faces on a demo site. */
export default function Team({ team }: Props) {
  return (
    <section aria-labelledby="team-title">
      <SectionHeading id="team-title" title={team.title} intro={team.intro} />
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.members.map((member) => (
          <li key={member.name} className="rounded-lg border border-stone bg-white p-6">
            <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full bg-sand font-display text-xl font-bold text-petrol ring-2 ring-stone">
              {initials(member.name)}
            </span>
            <h3 className="mt-4 text-h3">{member.name}</h3>
            <p className="font-medium text-brick">{member.role}</p>
            <p className="mt-3 text-ink">{member.bio}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-slate">{team.note}</p>
    </section>
  );
}
