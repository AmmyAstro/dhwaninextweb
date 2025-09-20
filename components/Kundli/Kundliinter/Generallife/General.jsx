'use client';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useGetGenPredMutation } from '@/app/redux/services/astrologyAPI';

export default function General() {
	const formInput = useSelector((state) => state.form);
	const [getGenPred, { data: gendata, isLoading: genload, isError: generr }] =
		useGetGenPredMutation();

	useEffect(() => {
		if (!formInput) return;
		const { day, month, year, hour, min, lat, lon, tzone } = formInput;

		if (day && month && year && hour && min && lat && lon && tzone) {
			const payload = { day, month, year, hour, min, lat, lon, tzone };
			getGenPred(payload);
		}
	}, [formInput, getGenPred]);

	if (!formInput)
		return <p className="text-center text-gray-400">Waiting for user data...</p>;

	if (genload){
        return (
            <div className="flex justify-center flex-col gap-4 items-center h-32">
                <span className="loader-all"></span>
                <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
            </div>
        );
    }

	if (generr || !gendata || typeof gendata !== 'object') {
		return <p className="text-center text-red-500">Failed to fetch General Prediction data...</p>;
	}

	const capitalize = (str) =>
		str.charAt(0).toUpperCase() + str.slice(1).replace(/_/g, ' ');

	return (
		<div className="basic-kundli-charts col-span-4 flex flex-col gap-2 items-center">
			<span className="text-sm md:text-xl text-[#fff] text-center font- bg-[#2f1254] rounded-full px-10 py-2 w-full shadow-lg">
				Dhwani Astro Kundli Birth Chart & Planetry Positions
			</span>

			<div className="general-life">
				<h5 className="md:p-5 p-2 text-center justify-self-center md:text-2xl text-base text-[#000]">
					General Life Reports
				</h5>

				<div className="basic-box flex flex-col gap-5">
					{Object.entries(gendata).map(([key, paras], index) => (
						<div key={index} className="basic-card flex bg-purple-50 flex-col items-center justify-center gap-2 border shadow-lg px-4 py-4 rounded-lg">
							<h5 className="text-[#000] text-sm md:text-base font-semibold shadow-2xl  bg-purple-200 px-6 py-2 rounded-full capitalize">
								{capitalize(key)}
							</h5>
							{paras.map((para, idx) => (
								<p key={idx} className="text-[#000] md:text-sm text-xs text-justify">
									{para}
								</p>
							))}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
