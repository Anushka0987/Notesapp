const Notes = ({ title, text, onDelete }) => {
  return (
    <div className="p-2">
      <div className="bg-gray-200 border border-[#E2E8F0] rounded-xl p-4 shadow-md w-[230px] min-h-[230px] relative">

        {/* Title + Delete */}
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-[#0E9594]">
            {title}
          </h3>

          <button
            onClick={onDelete}
            className="h-6 w-6 flex items-center justify-center bg-[#0E9594] text-white font-bold rounded-full shadow hover:bg-[#0B6E6D] transition"
          >
            ×
          </button>
        </div>

        {/* Note Text */}
        <p
          className="text-sm leading-relaxed text-[#0F172A] break-words overflow-y-auto max-h-[150px] pr-1"
        >
          {text}
        </p>

      </div>
    </div>
  );
};

export default Notes;
