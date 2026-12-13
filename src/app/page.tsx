import { profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";

// 와이어프레임 구성: 원형 프로필 사진 → 이름 → 한 줄 소개 → 세로 링크 카드 목록
export default function Home() {
  return (
    <>
      {/* 글래스 카드 뒤로 은은하게 비치는 장식용 빛 번짐 */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-orange-200/50 blur-3xl dark:bg-orange-900/20" />
        <div className="absolute -right-20 bottom-16 h-80 w-80 rounded-full bg-amber-100/70 blur-3xl dark:bg-amber-900/15" />
      </div>

      <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-7 pb-16 pt-24 sm:px-8 sm:pt-28">
        <div className="absolute right-5 top-5">
          <ThemeToggle />
        </div>

        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

        <nav aria-label="링크 목록" className="mt-12">
          <ul className="flex flex-col gap-4">
            {profile.links.map((link) => (
              <li key={link.id}>
                <LinkCard link={link} />
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </>
  );
}
