const OPENWEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5";

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

function validateCity(rawCity) {
  if (typeof rawCity !== "string") {
    return { error: "Please enter a city name." };
  }

  // Reject ASCII control characters while permitting spaces and international city names.
  for (let i = 0; i < rawCity.length; i += 1) {
    const code = rawCity.charCodeAt(i);
    if (code < 32 || code === 127) {
      return { error: "City name contains invalid characters." };
    }
  }

  const trimmed = rawCity.trim();
  if (!trimmed) {
    return { error: "Please enter a city name." };
  }

  if (trimmed.length > 100) {
    return { error: "City name is too long." };
  }

  return { city: trimmed };
}

function getUpstreamErrorPayload(status) {
  if (status === 400) {
    return { status: 400, error: "Invalid city name. Please check your input and try again." };
  }
  if (status === 401) {
    return { status: 401, error: "Weather API authentication failed on the server." };
  }
  if (status === 404) {
    return { status: 404, error: "City not found. Please check the city name and try again." };
  }
  if (status === 429) {
    return { status: 429, error: "API rate limit exceeded. Please wait a moment and try again." };
  }
  if (status >= 500) {
    return {
      status: 502,
      error: "Weather service is temporarily unavailable. Please try again later.",
    };
  }
  return {
    status,
    error: `Unable to fetch weather data (error ${status}). Please try again.`,
  };
}

export async function proxyOpenWeather(request, endpoint) {
  const rawApiKey = process.env.OPENWEATHER_API_KEY;
  const apiKey = typeof rawApiKey === "string" ? rawApiKey.trim() : "";

  if (!apiKey) {
    return jsonResponse(
      { error: "Server weather configuration is missing." },
      500
    );
  }

  const requestUrl = new URL(request.url, "http://localhost");
  const { city, error: validationError } = validateCity(requestUrl.searchParams.get("city"));
  if (validationError) {
    return jsonResponse({ error: validationError }, 400);
  }

  const upstreamUrl = new URL(`${OPENWEATHER_BASE_URL}/${endpoint}`);
  upstreamUrl.searchParams.set("q", city);
  upstreamUrl.searchParams.set("appid", apiKey);
  upstreamUrl.searchParams.set("units", "metric");

  let upstreamRes;
  try {
    upstreamRes = await fetch(upstreamUrl, {
      signal: AbortSignal.timeout(10000),
    });
  } catch (err) {
    const isTimeout = err?.name === "TimeoutError" || err?.name === "AbortError";
    return jsonResponse(
      {
        error: isTimeout
          ? "Weather service timed out. Please try again."
          : "Unable to reach the weather service. Please try again.",
      },
      isTimeout ? 504 : 502
    );
  }

  let data;
  try {
    data = await upstreamRes.json();
  } catch {
    data = null;
  }

  const code = Number(data?.cod ?? upstreamRes.status);
  if (!upstreamRes.ok || (Number.isFinite(code) && code !== 200)) {
    const mapped = getUpstreamErrorPayload(!upstreamRes.ok ? upstreamRes.status : code);
    return jsonResponse({ error: mapped.error }, mapped.status);
  }

  if (!data || typeof data !== "object" || (endpoint === "forecast" && !Array.isArray(data.list))) {
    return jsonResponse(
      { error: "Unexpected response from the weather service." },
      502
    );
  }

  return jsonResponse(data, 200);
}
