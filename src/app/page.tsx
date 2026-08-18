import Profile from "@/components/Profile";
import LinkList, { LinkItem } from "@/components/LinkList";

const links: LinkItem[] = [
  { id: "1", title: "GitHub", url: "https://github.com" },
  { id: "2", title: "Instagram", url: "https://instagram.com" },
  { id: "3", title: "Blog", url: "https://blog.example.com" },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 py-10 font-sans dark:bg-black">
      <main className="flex w-full max-w-sm flex-col rounded-3xl border border-zinc-300 bg-white dark:border-zinc-700 dark:bg-black">
        <Profile
          name="배태열"
          bio="Biologist, AI, Agent에 관심 많아요"
          avatarUrl="/avatar-placeholder.svg"
        />
        <LinkList links={links} />
      </main>
    </div>
  );
}
