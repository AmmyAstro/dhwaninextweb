const BASE_URL = "https://json.astrologyapi.com/v1/";

const USER_ID = process.env.NEXT_PUBLIC_ASTROLOGY_USER_ID;
const API_KEY = process.env.NEXT_PUBLIC_ASTROLOGY_API_KEY;

function getHeaders() {
    return {
        Authorization:
            "Basic " +
            Buffer.from(`${USER_ID}:${API_KEY}`).toString("base64"),
        "Content-Type": "application/json",
    };
}

async function post(endpoint, body) {
    console.log("SERVER API INPUT xxxxxxxx:", endpoint, body);

    const sanitizedBody = {
        day: Number(body.day),
        month: Number(body.month),
        year: Number(body.year),
        hour: Number(body.hour),
        min: Number(body.min),
        lat: Number(body.lat),
        lon: Number(body.lon),
        tzone: Number(body.tzone),
    };

    console.log("SERVER API SANITIZED BODY xxxxxxxxxxxxx:", sanitizedBody);

    const res = await fetch(`${BASE_URL}${endpoint}`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(sanitizedBody),
        cache: "no-store",
    });

    const data = await res.json();

    console.log("SERVER API RESPONSE xxxxxxxxxxxxx:", endpoint, data);

    if (!res.ok || data?.error) {
        console.error("SERVER API ❌ FAILED xxxxxxxxxxxxxxxxxx:", endpoint, data);
        return null;
    }

    return data;
}




// Kundli Doshas
export const fetchManglik = (body) =>
    post("manglik", body);

export const fetchKalSharp = (body) =>
    post("kalsarpa_details", body);

export const fetchPitraDosha = (body) =>
    post("pitra_dosha_report", body);

// Sadhesati APIs
export const fetchSadheSati = (body) =>
    post("sadhesati_current_status", body);

export const fetchSadheRemedies = (body) =>
    post("sadhesati_remedies", body);

export const fetchSadheDetails = (body) =>
    post("sadhesati_life_details", body);

