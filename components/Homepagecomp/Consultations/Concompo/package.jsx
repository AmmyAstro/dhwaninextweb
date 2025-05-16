export const BASE_PRICE = 800;

export const SESSION_LENGTHS = {
    HALF_HOUR: { label: "15 Minutes", multiplier: 1 },
    ONE_HOUR: { label: "20 Minutes", multiplier: 1.75 },
    FULL_DAY: { label: "30 Minutes", multiplier: 3.5 },
};

export const PACKAGES = [
    { id: "single", name: "Single Session", sessions: 1, discount: 0 },
    { id: "three", name: "3 Sessions", sessions: 3, discount: 0.15 },
    { id: "five", name: "5 Sessions", sessions: 5, discount: 0.25 },
];

export const TYPES = [
    { id: "1", label: "Birth Chart Analysis", href: "/past-life" },
    { id: "2", label: "Varshphal", href: "/kundli" },
    { id: "3", label: "Kundli Milan", href: "/numerology" },
    { id: "4", label: "Mangal Dosha Analysis", href: "/matchmaking" },
];
export const MTYPES = [
    { id: "1", label: " General Physician Consultation", href: "/past-life" },
    { id: "2", label: "Chronic Illness & Disease Consultation", href: "/kundli" },
    { id: "3", label: "Disease Timing & Recovery Forecast", href: "/numerology" },
    { id: "4", label: ". Mental & Emotional Health Consultation", href: "/matchmaking" },
    { id: "5", label: "Fertility, Pregnancy & Reproductive Health", href: "/matchmaking" },
    { id: "6", label: "Remedial Therapy & Planetary Healing", href: "/past-life" },

];
export const PTYPES = [
    { id: "1", label: "Reiki Healing Consultation", href: "/past-life" },
    { id: "2", label: "Chakra Balancing Session", href: "/kundli" },
    { id: "3", label: "Ayurvedic Healing Consultation", href: "/numerology" },
    { id: "4", label: "Spiritual Energy Cleansing", href: "/matchmaking" },
    { id: "5", label: "Crystal Healing Consultation", href: "/matchmaking" },
    { id: "6", label: "Pranic Healing Session", href: "/matchmaking" },

];
