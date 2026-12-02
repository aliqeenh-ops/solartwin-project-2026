const THINGSBOARD_URL = "https://thingsboard.cloud";
const ACCESS_TOKEN = "UeOAw7HQmaCspAuxoXHQ";

export async function getTelemetry() {
  const response = await fetch(
    `${THINGSBOARD_URL}/api/v1/${ACCESS_TOKEN}/telemetry`
  );

  if (!response.ok) {
    throw new Error("فشل الاتصال بـ ThingsBoard");
  }

  return response.json();
}