import { redis } from "../../../utils/upstashClient";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { id, status } = req.body;
  try {
    const cases = await redis.lrange("cases", 0, -1);
    let updatedCases = [];
    for (let c of cases) {
      let obj = JSON.parse(c);
      if (obj.id === id) {
        obj.status = status;
      }
      updatedCases.push(JSON.stringify(obj));
    }
    await redis.del("cases");
    for (let uc of updatedCases) {
      await redis.rpush("cases", uc);
    }
    res.status(200).json({ message: "Status oppdatert" });
  } catch (error) {
    res.status(500).json({ error: "Kunne ikke oppdatere status" });
  }
}