const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos((lat1 * Math.PI) / 180) *
            Math.cos((lat2 * Math.PI) / 180) *
            Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; 
}

app.post("/reverse", async (req, res) => {
    try {
        const { lat, lon } = req.body;

        if (!lat || !lon) {
            return res.status(400).json({ address: "Invalid coordinates" });
        }

        const response = await axios.get(
            "https://nominatim.openstreetmap.org/reverse",
            {
                params: {
                    format: "json",
                    lat,
                    lon,
                },
                headers: {
                    "User-Agent": "YummyHub-Student-Project",
                },
            }
        );

        res.json({
            address: response.data.display_name || "Address not found",
        });
    } catch (err) {
        console.error("Location /reverse error:", err.message);
        res.json({ address: "Unavailable" });
    }
});

app.post("/estimate", (req, res) => {
    try {
        const { userLat, userLon, restLat, restLon } = req.body;

        if (
            userLat == null ||
            userLon == null ||
            restLat == null ||
            restLon == null
        ) {
            return res
                .status(400)
                .json({ error: "Missing coordinates for distance" });
        }

        const distance = calculateDistance(
            userLat,
            userLon,
            restLat,
            restLon
        ); // in km

        const etaMinutes = Math.round((distance / 25) * 60);

        res.json({
            distance_km: distance.toFixed(2),
            eta: etaMinutes,
        });
    } catch (err) {
        console.error("Location /estimate error:", err.message);
        res.json({ error: "Location service error" });
    }
});

const PORT = 6003;
app.listen(PORT, () =>
    console.log(`Location Service running on http://localhost:${PORT}`)
);
