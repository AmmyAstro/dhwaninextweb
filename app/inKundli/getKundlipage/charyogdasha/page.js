// app/inKundli/getKundlipage/suggestion/page.js
export const revalidate = 60 * 60;
import { fetchCharDasha, fetchCurrentCharDasha, fetchYoginiDasha, fetchCurrentYoginiDasha } from "../../../api/astroapi.server.js";
import CharYogClient from "./CharYogClient";

export default async function CharYogPage({ searchParams }) {
    const formData = {
        day: Number(searchParams.day),
        month: Number(searchParams.month),
        year: Number(searchParams.year),
        hour: Number(searchParams.hour),
        min: Number(searchParams.min),
        lat: Number(searchParams.lat),
        lon: Number(searchParams.lon),
        tzone: Number(searchParams.tzone),
    };

    const isInvalid =
        !formData.day ||
        !formData.month ||
        !formData.year ||
        formData.hour == null ||
        formData.min == null ||
        !formData.lat ||
        !formData.lon ||
        !formData.tzone;

    if (isInvalid) {
        return <p className="text-center text-gray-400">Waiting for user data...</p>;
    }

  
    const [charData, charcData, yogniData, yognicData] = await Promise.all([
        fetchCharDasha(formData),
        fetchCurrentCharDasha(formData),
        fetchYoginiDasha(formData),
        fetchCurrentYoginiDasha(formData),

    ]);

    return (
        <section className="w-full">
            <CharYogClient
                charData={charData}
                charcData={charcData}
                yogniData={yogniData}
                yognicData={yognicData}
            />
        </section>
    );
}
