import CryptoJS from "crypto-js";

const SECRET_KEY =
  process.env.NEXT_PUBLIC_KUNDLI_SECRET || "kundli-secret-key";

/**
 * 🔐 Encode formData → encrypted hash (CLIENT)
 */
export function createKundliHash(formData) {
  try {
    const stablePayload = {
      day: Number(formData.day),
      month: Number(formData.month),
      year: Number(formData.year),
      hour: Number(formData.hour),
      min: Number(formData.min),
      lat: Number(formData.lat).toFixed(2),
      lon: Number(formData.lon).toFixed(2),
      tzone: Number(formData.tzone),
    };

    const encrypted = CryptoJS.AES.encrypt(
      JSON.stringify(stablePayload),
      SECRET_KEY
    ).toString();

    return encodeURIComponent(encrypted);
  } catch (err) {
    console.error("createKundliHash error:", err);
    return null;
  }
}

/**
 * 🔓 Decode encrypted hash → formData (SERVER)
 */
export function decodeKundliHash(hash) {
  try {
    const bytes = CryptoJS.AES.decrypt(
      decodeURIComponent(hash),
      SECRET_KEY
    );

    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    if (!decrypted) return null;

    return JSON.parse(decrypted);
  } catch (err) {
    console.error("decodeKundliHash error:", err);
    return null;
  }
}
