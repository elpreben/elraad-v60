import { redis } from "../../../utils/upstashClient";

export default async function handler(req, res) {
  try {
    const cases = await redis.lrange("cases", 0, -1);
    const parsed = cases.map(item => JSON.parse(item));
    res.status(200).json(parsed);
  } catch (error) {
    res.status(500).json({ error: "Kunne ikke hente saker" });
  }
}