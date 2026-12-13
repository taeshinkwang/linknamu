import "server-only";
import { MongoClient, type Collection } from "mongodb";

/** 링크별 클릭 수 문서: _id = 링크 id (profile.links의 id) */
export type ClickDoc = { _id: string; count: number };

const uri = process.env.MONGODB_URI;

// 개발 모드에서는 코드 수정 때마다 모듈이 다시 불러와지므로,
// 연결을 전역에 보관해 커넥션이 계속 늘어나지 않게 합니다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다. .env.local을 확인하세요.");
  }
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((err) => {
      // 연결에 실패하면 다음 요청에서 다시 시도할 수 있도록 비웁니다.
      globalForMongo._mongoClientPromise = undefined;
      throw err;
    });
  }
  return globalForMongo._mongoClientPromise;
}

/** DB 이름은 연결 문자열 경로(/linknamu)를 따릅니다. */
export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  return client.db().collection<ClickDoc>("clicks");
}
