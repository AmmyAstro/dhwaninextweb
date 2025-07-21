

// 'use client';

// import React from "react";
// import CustomInput from "../Custom/CustomInput";

// const UserDetFD = ({
//   title = "Your Details",
//   namePlaceholder = "Enter your name...",
//   birthPlacePlaceholder = "Enter Birth place...",
//   namePlaceholder = "Enter your name...",
//   birthPlacePlaceholder = "Enter Birth place...",
//   formData,
//   handleChange,
//   handleSubmit,
// }) => {
//   return (
//     <div className="w-full md:w-1/2 p-4 bg-purple-200 shadow-lg rounded-lg">
//       <h2 className="text-lg md:text-xl text-center text-black font-semibold mb-4">
//         {title}
//       </h2>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <CustomInput
//           label="Name"
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//           placeholder={namePlaceholder}
//           className="w-full p-2 shadow-lg rounded-full text-sm text-[#666] bg-white outline-none border-none"
//         />

//         <div className="flex gap-2">
//           <div className="w-1/2">
//             <label className="block text-xs md:text-sm text-[#666] font-medium mb-1">
//               Date of Birth
//             </label>
//             <CustomInput
//               type="date"
//               name="dob"
//               value={formData.dob}
// }) => {
//   return (
//     <div className="w-full md:w-1/2 p-4 bg-purple-200 shadow-lg rounded-lg">
//       <h2 className="text-lg md:text-xl text-center text-black font-semibold mb-4">
//         {title}
//       </h2>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <CustomInput
//           label="Name"
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//           placeholder={namePlaceholder}
//           className="w-full p-2 shadow-lg rounded-full text-sm text-[#666] bg-white outline-none border-none"
//         />

//         <div className="flex gap-2">
//           <div className="w-1/2">
//             <label className="block text-xs md:text-sm text-[#666] font-medium mb-1">
//               Date of Birth
//             </label>
//             <CustomInput
//               type="date"
//               name="dob"
//               value={formData.dob}
//               onChange={handleChange}
//               className="w-full p-2 shadow-lg rounded-full text-sm bg-white outline-none border-none"
//               required
//             />
//           </div>
//               {/* className="w-full p-2 shadow-lg rounded-full text-sm bg-white outline-none border-none"
//               required
//             /> */}
//           </div>

//           <div className="w-1/2">
//             <label className="block text-xs md:text-sm text-[#666] font-medium mb-1">
//               Birth Time
//             </label>
//           <div className="w-1/2">
//             <label className="block text-xs md:text-sm text-[#666] font-medium mb-1">
//               Birth Time
//             </label>
//             <CustomInput
//               type="time"
//               type="time"
//               name="birthTime"
//               value={formData.birthTime}
//               onChange={handleChange}
//               className="w-full p-2 shadow-lg rounded-full text-sm bg-white outline-none border-none"
//               className="w-full p-2 shadow-lg rounded-full text-sm bg-white outline-none border-none"
//               required
//             />
//           </div>
//         </div>


//         <CustomInput
//           label="Birth Place"
//           label="Birth Place"
//           type="text"
//           name="birthPlace"
//           value={formData.birthPlace}
//           onChange={handleChange}
//           required
//           placeholder={birthPlacePlaceholder}
//           className="w-full p-2 shadow-lg rounded-full text-sm text-[#666] bg-white outline-none border-none"
//         />

     
//       </form>
//     </div>
//   );
// };

// export default UserDetFD;
