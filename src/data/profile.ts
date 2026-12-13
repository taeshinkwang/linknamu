export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 (예: "/profile.jpg") 또는 next.config.mjs에 허용된 외부 이미지 URL */
  image: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "원개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.jpg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
    { id: "instagram", title: "Instagram", url: "https://www.instagram.com" },
  ],
};
