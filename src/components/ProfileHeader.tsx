import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      {/* 밝은 테두리 + 따뜻한 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-gradient-to-b from-white to-orange-100 p-1.5 shadow-[0_18px_40px_-12px_rgba(194,65,12,0.35),0_4px_10px_-4px_rgba(120,53,15,0.15)] dark:from-stone-600 dark:to-stone-800 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)]">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={120}
          height={120}
          priority
          className="h-28 w-28 rounded-full object-cover sm:h-[120px] sm:w-[120px]"
        />
      </div>
      <h1 className="mt-6 text-[1.625rem] font-bold leading-tight tracking-tight text-stone-900 dark:text-stone-50">
        {name}
      </h1>
      <p className="mt-2.5 max-w-xs text-balance break-keep text-[0.9375rem] leading-relaxed text-stone-500 dark:text-stone-400">
        {bio}
      </p>
    </section>
  );
}
