import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative flex min-h-14 w-full items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-16 py-4 text-[0.9375rem] font-semibold tracking-tight text-stone-800 shadow-[0_8px_24px_-14px_rgba(154,52,18,0.35)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_12px_28px_-14px_rgba(154,52,18,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 active:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-100 dark:shadow-[0_8px_24px_-14px_rgba(0,0,0,0.7)] dark:hover:bg-white/[0.1]"
    >
      {link.title}
      {/* 제목은 가운데 그대로 두고, 클릭 수는 오른쪽에 작게 */}
      <span className="absolute right-5 text-xs font-medium tabular-nums text-stone-400 dark:text-stone-500">
        <span className="sr-only">, 클릭 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
