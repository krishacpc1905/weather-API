const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();
const port = Number(process.env.PORT) || 3000;
const frontendPath = path.resolve(__dirname, "../frontend");

app.get("/api/weather", async (req, res) => {
    const city = req.query.city;
    if (typeof city !== "string" || !city.trim() || city.length > 100) {
        return res.status(400).json({ error: "Provide a city name (up to 100 characters)." });
    }

    const apiKey = process.env.WEATHER_API_KEY;
    if (!apiKey) {
        console.error("WEATHER_API_KEY is not configured.");
        return res.status(500).json({ error: "Weather service is not configured." });
    }

    const url = new URL("https://api.weatherapi.com/v1/current.json");
    url.search = new URLSearchParams({
        key: apiKey,
        q: city.trim(),
        aqi: "yes"
    }).toString();

    try {
        const upstream = await fetch(url, { signal: AbortSignal.timeout(10000) });
        const data = await upstream.json();

        if (!upstream.ok) {
            const status = upstream.status === 400 ? 400 : 502;
            return res.status(status).json({
                error: data.error?.message || "Weather provider request failed."
            });
        }

        return res.json(data);
    } catch (error) {
        console.error("Weather provider request failed:", error.message);
        return res.status(502).json({ error: "Weather service is currently unavailable." });
    }
});

app.use(express.static(frontendPath));

app.listen(port, () => {
    console.log(`Weather app listening on http://localhost:${port}`);
});
