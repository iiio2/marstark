import Image from "next/image";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type Props = {
  story: Dictionary["about"]["story"];
  name: Dictionary["about"]["name"];
};

export default function AboutStory({ story, name }: Props) {
  return (
    <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
      <section aria-labelledby="story-title">
        <h2 id="story-title" className="text-h2">
          {story.title}
        </h2>
        <div className="mt-5 max-w-[65ch] space-y-4 text-lg">
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      <aside aria-labelledby="name-title" className="self-start rounded-lg bg-petrol p-6 text-white sm:p-8">
        <Image src="/brand/huurbaken-mark.svg" alt="" width={32} height={32} className="size-14 rounded-md bg-sand p-2" />
        <h2 id="name-title" className="mt-5 text-h3 text-white">
          {name.title}
        </h2>
        <p className="mt-3 text-white/85">{name.text}</p>
      </aside>
    </div>
  );
}
