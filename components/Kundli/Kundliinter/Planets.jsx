'use client';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useGetPlanetsMutation, useGetVimAllMutation } from '@/app/redux/services/astrologyAPI';

export default function Planets() {
	const formInput = useSelector((state) => state.form);
	const [getPlanets, { data: pldata, isLoading: plload, isError: errpl }] =
		useGetPlanetsMutation();
	const [getVimAll, { data: vimdata, isLoading: vimload, isError: errvim }] =
		useGetVimAllMutation();



	useEffect(() => {
		if (!formInput) return;
		const { day, month, year, hour, min, lat, lon, tzone } = formInput;

		if (day && month && year && hour && min && lat && lon && tzone) {
			const payload = { day, month, year, hour, min, lat, lon, tzone };
			getPlanets(payload);
			getVimAll(payload);
		}
	}, [formInput, getPlanets, getVimAll]);
	const roundUp = (num, decimalPlaces) => {
		if (typeof num !== 'number') return '—';
		const factor = Math.pow(10, decimalPlaces);
		return Math.ceil(num * factor) / factor;
	};
	if (!formInput)
		return <p className="text-center text-gray-400">Waiting for user data...</p>;
	if (plload || vimload){
        return (
            <div className="flex justify-center flex-col gap-4 items-center h-32">
                <span className="loader-all"></span>
                <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
            </div>
        );
    }
	if (errpl || !Array.isArray(pldata)) {
		return (<p className="text-center text-red-500">Failed to fetch planet data.</p>);
	}
	if (errvim || !Array.isArray(vimdata)) {
		return (<p className="text-center text-red-500">Failed to fetch Vimshottari Dasha data</p>);
	}

	return (
		<div className="basic-kundli-charts flex flex-col gap-4 items-center px-4 pb-10">
			<h2 className="text-lg md:text-xl font-bold text-purple-700">
				Planet Positions
			</h2>
			<div className="basic-det w-full flex flex-col border rounded-lg shadow-lg p-2 border-purple-100">
				<div className="overflow-x-auto w-[22rem] md:w-full text-[#000] text-xs md:text-sm">
					<div className="basic-box flex flex-col gap-1 w-[40rem] md:w-full">
						<div className="pl-ul grid grid-cols-9 bg-purple-400 rounded-lg px-5 py-2 text-nowrap">
							{[
								'Planet', 'Sign', 'Sign Lord', 'Nakshatra', 'Naksh Lord', 'Degree', 'Retro(R)', 'Awastha', 'House',].map((head, i) => (
									<h5 key={i} className="text-sm font-semibold">
										{head}
									</h5>
								))}
						</div>

						{pldata.map((item, index) => (
							<div
								key={index}
								className="grid grid-cols-9 bg-purple-200 rounded-lg px-4 py-2 mb-2">
								<span>{item.name || '—'}</span>
								<span>{item.sign || '—'}</span>
								<span>{item.signLord || '—'}</span>
								<span>{item.nakshatra || '—'}</span>
								<span>{item.nakshatraLord || '—'}</span>
								<span>{roundUp(item.normDegree, 3)}</span>
								<span>{item.isRetro ? 'Yes' : 'No'}</span>
								<span>{item.planet_awastha || '—'}</span>
								<span>{item.house || '—'}</span>
							</div>
						))}
					</div>
				</div>

				<div className="grid grid-cols-2 gap-5">

					<div className="vimh-det mt-6">
						<h5 className="p-5 text-center text-2xl text-[#000]">
							Vimshottari Dasha
						</h5>
						<div className="basic-box flex flex-col gap-3 text-[#000]">
							<div className="pl-ul grid grid-cols-4 bg-purple-400 rounded-lg px-5 py-2">
								{['Planet', 'Start Date', 'End Date', 'Next'].map((head, i) => (
									<h5 key={i} className="md:text-sm text-xs font-semibold">
										{head}
									</h5>
								))}
							</div>

							{vimdata.map((item, index) => (
								<div
									key={index}
									className="basic-card grid grid-cols-4 gap-4 bg-purple-200 rounded-lg px-5 text-sm py-2"
								>
									<span>{item.planet || '—'}</span>
									<span>{item.start || '—'}</span>
									<span>{item.end || '—'}</span>
									<span>{item.nxt || '—'}</span>
								</div>
							))}
						</div>
					</div>

					{/* <div className="planets-det mt-6">
						<h5 className="md:p-5 p-2 text-center justify-self-center md:text-2xl text-xl text-[#000]">Planet Nature</h5>
						<div className="pla-det-bx gap-5 bg-purple-200 p-5 rounded-lg flex flex-col justify-center justify-self-center">

						 <div key={index} className="flex gap-5 text-[#000] text-sm">
								{['GOOD', 'BAD', 'KILLER', 'YOGAKARAKA'].map((head, i) => (
									<h5 key={i} className="md:text-sm text-xs font-semibold">
										{head}
									</h5>
								))} 
								 {pndata.map((item, index) => (
									<div
										key={index}
										className="basic-card grid grid-cols-4 gap-4 bg-purple-200 rounded-lg px-5 py-2"
									>
										<span>{item.planet || '—'}</span>
										<span>{item.start || '—'}</span>
										<span>{item.end || '—'}</span>
										<span>{item.nxt || '—'}</span>
									</div>
								))} 
							</div> 

						</div>
					</div> */}
					
				</div>
			</div>
		</div>
	);
}
