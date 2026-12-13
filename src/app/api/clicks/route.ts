import { getClicksCollection } from "@/lib/mongodb";
import { profile } from "@/data/profile";

// profile.ts에 등록된 링크만 집계합니다. (임의의 id로 문서가 생기는 것 방지)
const linkIds = new Set(profile.links.map((link) => link.id));

/** 모든 링크의 현재 클릭 수를 한 번에 반환: { counts: { github: 3, ... } } */
export async function GET() {
  try {
    const clicks = await getClicksCollection();
    const docs = await clicks.find({ _id: { $in: [...linkIds] } }).toArray();

    const counts: Record<string, number> = {};
    for (const id of linkIds) counts[id] = 0;
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json({ counts });
  } catch (err) {
    console.error("[GET /api/clicks]", err);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

/** 링크 하나의 클릭 수를 1 늘림. 요청 본문: { id: "github" } */
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }
  if (typeof id !== "string" || !linkIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const clicks = await getClicksCollection();
    const doc = await clicks.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ id, count: doc?.count ?? 1 });
  } catch (err) {
    console.error("[POST /api/clicks]", err);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
