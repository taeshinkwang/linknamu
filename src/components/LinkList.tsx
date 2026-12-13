"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "@/components/LinkCard";

type Props = {
  links: LinkItem[];
};

type Counts = Record<string, number>;

export default function LinkList({ links }: Props) {
  // 데이터를 받기 전에는 모두 0회로 표시
  const [counts, setCounts] = useState<Counts>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옴
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { counts: Counts }) => {
        // 응답이 오기 전에 눌린 클릭(낙관적 +1)이 응답 값보다 크면 유지
        setCounts((prev) => {
          const next: Counts = { ...data.counts };
          for (const [id, n] of Object.entries(prev)) next[id] = Math.max(next[id] ?? 0, n);
          return next;
        });
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        console.error("클릭 수를 불러오지 못했습니다:", err);
      });
    return () => controller.abort();
  }, []);

  const handleClick = (id: string) => {
    // 화면에는 즉시 +1 반영 (링크는 새 탭에서 열림)
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true, // 페이지를 벗어나도 요청이 끝까지 전송되도록
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { id: string; count: number }) => {
        // 다른 방문자의 클릭까지 포함된 서버 값으로 맞춤
        setCounts((prev) => ({ ...prev, [data.id]: Math.max(prev[data.id] ?? 0, data.count) }));
      })
      .catch((err) => console.error("클릭 수를 저장하지 못했습니다:", err));
  };

  return (
    <ul className="flex flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts[link.id] ?? 0} onClick={() => handleClick(link.id)} />
        </li>
      ))}
    </ul>
  );
}
