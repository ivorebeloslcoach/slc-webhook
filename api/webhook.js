export default function handler(req, res) {
  if (req.method === "POST") {

    const data = req.body;

    console.log("Webhook recebido:", data);

    return res.status(200).json({
      ok: true
    });

  }

  res.status(405).send("Only POST allowed");
}
