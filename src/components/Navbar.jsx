// import { useState } from 'react';

// const Navbar = ({ user, openLogin, logout, searchQuery, setSearchQuery }) => {
//   const [showDropdown, setShowDropdown] = useState(false);

//   return (
//     <div className="w-full bg-[#0E9594] text-white py-4 px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-md">
      
//       {/* Logo */}
//       <h1 className="text-2xl font-bold tracking-wide text-white text-center md:text-left">
//         My Notes
//       </h1>

//       {/* Search */}
//       <div className="relative w-full md:w-1/2 lg:w-1/3 mx-auto md:mx-0">
//         <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-white text-lg">
//           search
//         </span>
//         <input
//           type="text"
//           placeholder="Search your notes..."
//           className="w-full bg-[#0B6E6D] pl-10 pr-4 py-2 rounded-xl text-white placeholder-gray-200 outline-none"
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//         />
//       </div>

//       {/* User / Login */}
//       {user ? (
//         <div className="relative">
//           <div
//             className="h-10 w-10 pb-1 bg-[#0B6E6D] rounded-full flex items-center justify-center text-xl font-semibold cursor-pointer"
//             onClick={() => setShowDropdown(!showDropdown)}
//           >
//             {user.charAt(0).toUpperCase()}
//           </div>

//           {showDropdown && (
//             <div className="absolute right-0 mt-6 bg-white text-[#0F172A] rounded-xl shadow-lg w-28 text-center z-10 border border-[#E2E8F0]">
//               <button
//                 onClick={() => {
//                   logout();
//                   setShowDropdown(false);
//                 }}
//                 className="py-2 px-4 w-full rounded-lg bg-[#0E9594] hover:bg-[#0B6E6D] transition"
//               >
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>
//       ) : (
//         <button
//           onClick={openLogin}
//           className="bg-white text-[#0E9594] hover:bg-[#E0F2F1] px-5 py-2 rounded-lg font-medium text-sm transition"
//         >
//           Login
//         </button>
//       )}
//     </div>
//   );
// };

// export default Navbar;




import { useState } from 'react';

const Navbar = ({ user, openLogin, logout, searchQuery, setSearchQuery }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="w-full bg-[#0E9594] text-white py-4 px-6 shadow-md">

      {/* Flex container with wrapping */}
      <div className="flex flex-wrap items-center justify-between gap-4 w-full">

        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide text-white">
          My Notes
        </h1>

        {/* Search Bar (moves down only when screen is small) */}
        <div className="relative w-full md:w-1/2 lg:w-1/3 order-3 md:order-none">
          <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-white text-lg">
            search
          </span>

          <input
            type="text"
            placeholder="Search your notes..."
            className="w-full bg-[#0B6E6D] pl-10 pr-4 py-2 rounded-xl text-white placeholder-gray-200 outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* User / Login */}
        {user ? (
          <div className="relative">
            <div
              className="h-10 w-10 pb-1 bg-[#0B6E6D] rounded-full flex items-center justify-center text-xl font-semibold cursor-pointer"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              {user.charAt(0).toUpperCase()}
            </div>

            {showDropdown && (
              <div className="absolute right-0 mt-6 bg-white text-[#0F172A] rounded-xl shadow-lg w-28 text-center z-10 border border-[#E2E8F0]">
                <button
                  onClick={() => {
                    logout();
                    setShowDropdown(false);
                  }}
                  className="py-2 px-4 w-full rounded-lg bg-[#0E9594] hover:bg-[#0B6E6D] transition"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={openLogin}
            className="bg-white text-[#0E9594] hover:bg-[#E0F2F1] px-5 py-2 rounded-lg font-medium text-sm transition"
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
