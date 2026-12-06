
const CLASS_CONFIG = {
  name: "Python Fundamental",
  type: "Free Course",
  date: "2026-12-06",
  start: "2026-12-06T20:00:00+06:00",
  activation: "2026-12-06T19:55:00+06:00",
  end: "2026-12-06T21:00:00+06:00",

  timezone: "Asia/Dhaka",

  // Add your actual meeting URL here.
  meetingUrl: ""
};

function getStatus(now) {
  const activation = Date.parse(CLASS_CONFIG.activation);
  const start = Date.parse(CLASS_CONFIG.start);
  const end = Date.parse(CLASS_CONFIG.end);

  if (now < activation) return "upcoming";
  if (now < start) return "ready";
  if (now < end) return "live";

  return "ended";
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/class") {
      const now = Date.now();
      const status = getStatus(now);

      const response = {
        name: CLASS_CONFIG.name,
        type: CLASS_CONFIG.type,
        date: CLASS_CONFIG.date,
        start: CLASS_CONFIG.start,
        activation: CLASS_CONFIG.activation,
        end: CLASS_CONFIG.end,
        timezone: CLASS_CONFIG.timezone,
        status,

        // Meeting link is exposed only after activation.
        meetingUrl:
          status === "ready" || status === "live"
            ? CLASS_CONFIG.meetingUrl
            : null,

        serverTime: new Date(now).toISOString()
      };

      return Response.json(response, {
        headers: {
          "Cache-Control": "no-store",
          "Access-Control-Allow-Origin": "*"
        }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
