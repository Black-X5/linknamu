import Image from "next/image";

interface ProfileProps {
  name: string;
  bio: string;
  avatarUrl?: string;
}

export default function Profile({ name, bio, avatarUrl }: ProfileProps) {
  const initial = name.charAt(0);

  return (
    <div className="flex w-full flex-col items-center gap-4 px-6 pt-10 pb-6">
      {avatarUrl ? (
        <Image
          src={avatarUrl}
          alt={`${name} 프로필 사진`}
          width={96}
          height={96}
          className="h-24 w-24 rounded-full object-cover"
          priority
        />
      ) : (
        <div
          aria-label={`${name} 프로필 사진 없음`}
          className="flex h-24 w-24 items-center justify-center rounded-full bg-zinc-900 text-3xl font-semibold text-white dark:bg-zinc-100 dark:text-black"
        >
          {initial}
        </div>
      )}
      <div className="flex w-full flex-col items-start gap-1 text-left">
        <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          {name}
        </h1>
        <p className="text-sm text-purple-600 dark:text-purple-400">{bio}</p>
      </div>
    </div>
  );
}
