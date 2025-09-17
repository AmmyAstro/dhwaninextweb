'use client';

import React, { useState, useEffect } from 'react';
import Personal from '@/components/Smcompo/Personal';
import {
  useGetMatchAsktPMutation,
  useGetMatchObstMutation,
  useGetMatchAstroMutation,
  useGetMatchManglikMutation,
  useGetMatchMrepoMutation
} from '@/app/redux/services/astrologyAPI';

const MatchResult = ({ boyData, girlData }) => {
  const [localMatchData, setLocalMatchData] = useState(null);
  const [matchObsData, setMatchObsData] = useState(null);
  const [astroData, setAstroData] = useState(null);
  const [manglikData, setManglikData] = useState(null);
  const [matchReport, setMatchReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [triggerMatch] = useGetMatchAsktPMutation();
  const [triggerMatchObs] = useGetMatchObstMutation();
  const [triggerMatchAstro] = useGetMatchAstroMutation();
  const [triggerManglik] = useGetMatchManglikMutation();
  const [triggerMatchReport] = useGetMatchMrepoMutation();

  useEffect(() => {
    // Only run if all required data exists
    if (!boyData?.name || !girlData?.name || !boyData.birthPlace || !girlData.birthPlace) return;

    const payload = {
      m_day: +boyData.dobDay || 1,
      m_month: +boyData.dobMonth || 1,
      m_year: +boyData.dobYear || 2000,
      m_hour: +boyData.birthHour || 0,
      m_min: +boyData.birthMinute || 0,
      m_lat: 0,
      m_lon: 0,
      m_tzone: 5.5,
      m_birthplace: boyData.birthPlace,

      f_day: +girlData.dobDay || 1,
      f_month: +girlData.dobMonth || 1,
      f_year: +girlData.dobYear || 2000,
      f_hour: +girlData.birthHour || 0,
      f_min: +girlData.birthMinute || 0,
      f_lat: 0,
      f_lon: 0,
      f_tzone: 5.5,
      f_birthplace: girlData.birthPlace,
    };

    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        const [local, obs, astro, manglik, report] = await Promise.all([
          triggerMatch(payload).unwrap(),
          triggerMatchObs(payload).unwrap(),
          triggerMatchAstro(payload).unwrap(),
          triggerManglik(payload).unwrap(),
          triggerMatchReport(payload).unwrap()
        ]);

        setLocalMatchData(local);
        setMatchObsData(obs);
        setAstroData(astro);
        setManglikData(manglik);
        setMatchReport(report);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch match data. Make sure all fields are correct.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [boyData, girlData]);

  // Helper function to safely render
  const safeDisplay = (val) => val || '-';

  return (
    <div className="min-h-screen flex flex-col items-center py-4 px-4">
      <h1 className="text-xl font-semibold text-[#000]">
        <span className="text-red-500">Free Match Making - Kundli Milan</span> Report
      </h1>

      {loading && <p className="text-purple-600 py-4 animate-pulse">Loading match details...</p>}
      {error && <p className="text-red-600 py-4">{error}</p>}

      <div className="w-full max-w-4xl mx-auto mt-4 flex flex-col gap-6">
        {/* Boy/Girl Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-purple-200 p-4 rounded-lg flex flex-col gap-1">
            {/* <p><strong>Name:</strong> {safeDisplay(boyData.name)}</p> */}
            <p><strong>Birth Date:</strong> {`${safeDisplay(boyData.dobDay)}-${safeDisplay(boyData.dobMonth)}-${safeDisplay(boyData.dobYear)}`}</p>
            <p><strong>Birth Time:</strong> {`${safeDisplay(boyData.birthHour)}:${safeDisplay(boyData.birthMinute)}:${safeDisplay(boyData.birthSecond)}`}</p>
            <p><strong>Birth Place:</strong> {safeDisplay(boyData.birthPlace)}</p>
          </div>
          <div className="bg-pink-200 p-4 rounded-lg flex flex-col gap-1">
            {/* <p><strong>Name:</strong> {safeDisplay(girlData.name)}</p> */}
            <p><strong>Birth Date:</strong> {`${safeDisplay(girlData.dobDay)}-${safeDisplay(girlData.dobMonth)}-${safeDisplay(girlData.dobYear)}`}</p>
            <p><strong>Birth Time:</strong> {`${safeDisplay(girlData.birthHour)}:${safeDisplay(girlData.birthMinute)}:${safeDisplay(girlData.birthSecond)}`}</p>
            <p><strong>Birth Place:</strong> {safeDisplay(girlData.birthPlace)}</p>
          </div>
        </div>


        <div className="dosh-tf grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {matchReport && (
            <>
              {Object.entries(matchReport)
                .filter(([key, value]) => key !== 'conclusion' && value?.status !== undefined)
                .map(([key, value], index) => (
                  <div
                    key={index}
                    className="px-2 py-2 rounded-lg shadow-lg point-bx flex gap-2 flex-col items-center justify-center bg-gradient-to-r from-[#c54e5a6b] to-[#7042ac98]"
                  >
                    <img
                      src={imageMap[key] || '/assets/icons/default.png'}
                      alt={key}
                      className="w-12 h-12 object-contain mb-2"
                    />
                    <h4 className="text-base font-semibold capitalize">{key.replace('_', ' ')}</h4>
                    <p className='text-black bg-white rounded-full text-xs font-semibold px-5 py-1'>Status: {value.status ? 'true' : 'false'}</p>
                  </div>
                ))}
            </>
          )}

          {matchReport?.conclusion?.match_report && (
            <div className="mt-4 bg-purple-100 border border-purple-300 rounded-lg p-4 text-sm text-black shadow col-span-full">
              <h4 className="font-semibold text-purple-500 mb-2">Conclusion :</h4>
              <p>{matchReport.conclusion.match_report}</p>
            </div>
          )}
        </div>

        <div className="match-mang mt-8 p-4 bg-purple-50 border border-purple-200 rounded-lg text-sm text-black shadow">
          <h4 className="text-xl text-center font-semibold mb-3 text-purple-600">Manglik Dosha Analysis</h4>
          <div className="grid grid-cols-2 gap-5  ">
            {manglikData ? (
              <>
                {['male', 'female'].map(gender => (
                  <div key={gender} className="mb-6 flex flex-col gap-1">
                    <h5 className="font-semibold text-base text-center mb-1 text-purple-500 capitalize">{gender}'s Analysis</h5>
                    <p className='flex gap-5'><strong>Is Manglik:</strong> {manglikData[gender].is_present ? 'Yes' : 'No'}</p>
                    <p className='flex gap-5'><strong>Manglik Status:</strong> {manglikData[gender].manglik_status}</p>
                    <p className='flex gap-5'><strong>Manglik percentage:</strong> {manglikData[gender].percentage_manglik_present}%</p>
                    <p className='flex gap-5'><strong>Manglik percentage After Cancellation :</strong> {manglikData[gender].percentage_manglik_after_cancellation}%</p>
                    <p className='flex gap-5'><strong>Report:</strong> {manglikData[gender].manglik_report}</p>
                    {renderManglikRules(manglikData[gender].manglik_present_rule.based_on_aspect, 'Based on Aspects')}
                    {renderManglikRules(manglikData[gender].manglik_present_rule.based_on_house, 'Based on House')}
                    {renderManglikRules(manglikData[gender].manglik_cancel_rule, 'Cancellation Rules')}
                  </div>
                ))}
                <div className="mt-4 p-3 bg-purple-100 rounded-lg w-full col-span-2">
                  <p><strong>Conclusion:</strong> {manglikData.conclusion.report}</p>
                </div>
              </>
            ) : (
              <p className="text-gray-500">Manglik data not available.</p>
            )}
          </div>
        </div>

        {isLoading && <p className="py-4 text-center text-purple-600 animate-pulse">Loading match details...</p>}
        {isError && <p className="py-4 text-center text-red-600">Error: {error?.data || error.error}</p>}

        {localMatchData && (
          <div className="mt-6 askdoot">
            <h3 className="text-xl font-semibold text-center text-purple-700 mb-4">Ashtakoot Match Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.entries(localMatchData).map(([key, val]) => {
                if (key === 'total' || key === 'conclusion') return null;
                return (
                  <div key={key} className="border-b bg-purple-100 border-purple-200 px-3 py-4 text-xs rounded-lg shadow-lg text-[#000] flex flex-col gap-1.5">
                    <span className="font-semibold">{key.toUpperCase()}</span>
                    <div className="grid grid-cols-2 justify-between">
                      <div className="flex gap-1"><span className="font-semibold text-purple-400">Male:</span><span>{val.male_koot_attribute}</span></div>
                      <div className="flex gap-1"><span className="font-semibold text-pink-400">Female:</span><span>{val.female_koot_attribute}</span></div>
                    </div>
                    <div className="grid grid-cols-2 justify-between">
                      <div className="flex gap-1"><span className="font-semibold text-purple-400">Received Points:</span><span>{val.received_points}</span></div>
                      <div className="flex gap-1"><span className="font-semibold text-pink-400">Total Points:</span><span>{val.total_points}</span></div>
                    </div>
                    <p><b className="font-semibold text-purple-400">Description:</b> {val.description}</p>
                  </div>
                );
              })}
            </div>

            {localMatchData.total && localMatchData.conclusion && (
              <div className="mt-6 p-4 bg-purple-100 border-purple-200 text-black rounded-lg">
                <h4 className="font-semibold text-base text-center">
                  Total Score: {localMatchData.total.received_points} / {localMatchData.total.total_points}
                </h4>
                <p className="mt-1 text-sm">{localMatchData.conclusion.report}</p>
              </div>
            )}
          </div>
        )}

        <div className="match-obs mt-8 p-4 bg-purple-50 border border-purple-200 rounded-lg text-sm text-black shadow">
          <h4 className="text-xl font-semibold mb-2 text-center text-purple-600">Obstructions in Match Making</h4>
          {matchObsData ? (
            <>
              <p><strong>Is Vedha Present?</strong> {matchObsData.is_present ? 'Yes' : 'No'}</p>
              <p><strong>Vedha Report:</strong> {matchObsData.vedha_report}</p>
              {matchObsData.vedha_name && (
                <p><strong>Vedha Name:</strong> {matchObsData.vedha_name}</p>
              )}
            </>
          ) : (
            <p className="text-gray-500">Vedha data not available.</p>
          )}
        </div>

        <div className="match-astro mt-8 p-4 bg-white border border-purple-200 rounded-lg text-sm text-black shadow">
          <h4 className="text-xl text-center font-semibold mb-3 text-purple-600">Matching Astrological Birth Details</h4>
          {astroData ? (
            <div className="grid md:grid-cols-2 gap-6 px-5">
              {renderAstroBlock("Male's Astrological Details", astroData.male_astro_details, 'purple', "text-purple-400")}
              {renderAstroBlock("Female's Astrological Details", astroData.female_astro_details, 'pink', "text-pink-400")}
            </div>
          ) : (
            <p className="text-gray-500">Astro data not available.</p>
          )}
        </div>

        <div className="result-compat border border-gray-400 rounded-lg p-5 text-black flex flex-col gap-5 mt-5">
          <Personal />
        </div>
      </div>
    </div>
  );
};

export default MatchResult;
