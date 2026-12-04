export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const token = process.env.THINGSBOARD_DEVICE_TOKEN;

  if (!token) {
    return res.status(500).json({
      error: "Device token is missing"
    });
  }

  const allowedKeys = [
    "voltage",
    "Current mA",
    "Power mW",
    "lux",
    "expected mW",
    "ina ok",
    "Bk ok"
  ];

  const telemetry: Record<string, number | boolean> = {};

  for (const key of allowedKeys) {
    const value = req.body?.[key];

    if (
      typeof value === "number" ||
      typeof value === "boolean"
    ) {
      telemetry[key] = value;
    }
  }

  if (Object.keys(telemetry).length === 0) {
    return res.status(400).json({
      error: "No valid telemetry values received"
    });
  }

  try {
    const response = await fetch(
      `https://thingsboard.cloud/api/v1/${token}/telemetry`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(telemetry)
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      return res.status(response.status).json({
        error: "ThingsBoard rejected telemetry",
        details: errorText
      });
    }

    return res.status(200).json({
      success: true,
      sent: telemetry
    });

  } catch (error) {
    return res.status(502).json({
      error: "ThingsBoard connection failed"
    });
  }
}
