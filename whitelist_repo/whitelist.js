export default async function handler(req, res) {
  const { caller_number } = req.query;
  if (!caller_number) return res.status(400).json({ error: "caller_number required" });

  // Placeholder whitelist
  const allowed = ["+17206887666", "+13059891707"];

  const authorized = allowed.includes(caller_number);
  return res.status(200).json({ authorized });
}
