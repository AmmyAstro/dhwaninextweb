'use client';
import { useSelector } from 'react-redux';
import useScrollZoom from '@/app/hooks/scrollZoom';
import { useGetMoonBioMutation } from '@/app/redux/services/astrologyAPI';
import { useAPIFetchMHook } from '@/Hooks/useAPIFetchMHook';

export default function Moonbio() {
  useScrollZoom('.head-wrap');

  const formData = useSelector((state) => state.daUserForm);

  const isFormEmpty =
    !formData?.day ||
    !formData?.month ||
    !formData?.year ||
    !formData?.hour ||
    !formData?.min ||
    !formData?.lat ||
    !formData?.lon ||
    !formData?.tzone;

    const [getMoonBio] = useGetMoonBioMutation();
  const { mainData: daily, loading, error } = useAPIFetchMHook(getMoonBio, formData);

 if (
    !formData?.day ||
    !formData?.month ||
    !formData?.year ||
    !formData?.hour ||
    !formData?.min ||
    !formData?.lat ||
    !formData?.lon ||
    !formData?.tzone
  ) {
    return <p className="text-center text-gray-400">Waiting for user data...</p>;
  }

  if (loading) {
    return (
      <div className="flex justify-center flex-col gap-4 items-center h-32">
        <span className="loader-all"></span>
        <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  if (!daily) {
    return <p className="text-center text-red-500">Failed to fetch prediction.</p>;
  }

  // destructuring API response
  const {
    birth_pakshi,
    considered_date,
    birth_pakshi_details: details,
    activity_cycle,
  } = daily;

  const activityDay = activity_cycle?.day || [];
  const activityNight = activity_cycle?.night || [];

  return (
    <div className="basic-kundli-charts pt-3 flex flex-col gap-2 md:col-span-4 items-center">
      {/* Header */}
      <div className="h-f-par flex flex-col gap-2 items-center justify-center place-self-center w-[95%] md:w-full lg:w-[100%] bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-lg p-5">
        <h5 className="text-base md:text-xl text-[#000] font-semibold">
          <span className="text-red-500">Moon Biorhythm </span> - Prediction Calculator
        </h5>
        <span className="text-[#000] lg:text-base text-sm">
          The response information about an individual's birth pakshi and its details, along with
          the recommended activities to perform during the day and night based on the moon's
          position.
        </span>
      </div>

      {/* Main Content */}
      <div className="md:w-full w-[95%] place-self-center mt-1 md:mt-3 p-4 bg-white rounded-2xl shadow space-y-2 text-black">
        <h2 className="md:text-2xl text-xl font-bold text-purple-600">🌙 Moon Bio</h2>

        {/* Basic Info */}
        <div className="text-base  grid grid-cols-2">
          <p>
            <strong>Birth Pakshi:</strong> {birth_pakshi}
          </p>
          <p>
            <strong>Considered Date:</strong> {considered_date}
          </p>
          <p>
            <strong>Color:</strong> {details?.color}
          </p>
          <p>
            <strong>Direction:</strong> {details?.direction}
          </p>
        </div>

        {/* Bird Details */}
        <div className="grid grid-cols-2 md:grid-cols-3 text-sm md:text-base gap-4">
          <div className="border border-purple-200 bg-purple-200 rounded-lg shadow p-3">
            <h3 className="font-semibold">📝 Name Letters</h3>
            <ul className="list-disc ml-5 text-sm lg:text-base">
              {details?.name_letter?.map((letter, idx) => (
                <li key={idx}>{letter}</li>
              ))}
            </ul>
          </div>

          <div className="border border-purple-200 bg-purple-200 rounded-lg shadow p-3">
            <h3 className="font-semibold">⚔️ Enemies</h3>
            <ul className="list-disc ml-5 text-sm lg:text-base">
              {details?.enemy?.map((enemy, idx) => (
                <li key={idx}>{enemy}</li>
              ))}
            </ul>
          </div>

          <div className="border border-purple-200 bg-purple-200 rounded-lg shadow p-3">
            <h3 className="font-semibold">🤝 Friends</h3>
            <ul className="list-disc ml-5 text-sm lg:text-base">
              {details?.friend?.map((friend, idx) => (
                <li key={idx}>{friend}</li>
              ))}
            </ul>
          </div>

          <div className="border border-purple-200 bg-purple-200 rounded-lg shadow p-3">
            <h3 className="font-semibold">🌞 Day Ruling Days</h3>
            <ul className="list-disc ml-5 text-sm lg:text-base">
              {details?.day_ruling_days?.map((dayrul, idx) => (
                <li key={idx}>{dayrul}</li>
              ))}
            </ul>
          </div>

          <div className="border border-purple-200 bg-purple-200 rounded-lg shadow p-3">
            <h3 className="font-semibold">🌜 Night Ruling Days</h3>
            <ul className="list-disc ml-5 text-sm lg:text-base">
              {details?.night_ruling_days?.map((ntrul, idx) => (
                <li key={idx}>{ntrul}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Activities Day */}
        <div>
          <h3 className="text-xl font-semibold mt-4 py-2">🌞 Day Activities</h3>
          <div className="text-sm md:text-base grid grid-cols-2 md:gap-8 gap-3">
            {activityDay.map((act, idx) => (
              <div
                key={idx}
                className="p-3 text-sm lg:text-base border rounded-lg border-purple-200 bg-purple-200"
              >
                <p>
                  <strong>Time:</strong> {act.start_time} - {act.end_time}
                </p>
                <p>
                  <strong>Activity:</strong> {act.activity} ({act.activity_meaning})
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Activities Night */}
        <div>
          <h3 className="text-xl font-semibold mt-4 py-2">🌜 Night Activities</h3>
          <div className="text-sm md:text-base grid grid-cols-2 md:gap-8 gap-3">
            {activityNight.map((act, idx) => (
              <div
                key={idx}
                className="p-3 text-sm lg:text-base border rounded-lg border-purple-200 bg-purple-200"
              >
                <p>
                  <strong>Time:</strong> {act.start_time} - {act.end_time}
                </p>
                <p>
                  <strong>Activity:</strong> {act.activity} ({act.activity_meaning})
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
