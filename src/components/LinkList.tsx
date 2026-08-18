export interface LinkItem {
  id: string;
  title: string;
  url: string;
}

interface LinkListProps {
  links: LinkItem[];
}

export default function LinkList({ links }: LinkListProps) {
  return (
    <ul className="flex w-full flex-col gap-3 px-6 pb-10">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center rounded-xl border border-purple-400 px-5 py-3 text-center font-medium text-zinc-900 transition-colors hover:bg-purple-50 dark:border-purple-500 dark:text-zinc-50 dark:hover:bg-purple-950/30"
          >
            {link.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
