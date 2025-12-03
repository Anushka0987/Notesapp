const Main = ({ title, text, setTitle, setText, onSubmit }) => {
  return (
    <div className="w-full flex px-6 py-6">
      <form 
        className="w-full max-w-xl bg-white border border-[#E2E8F0] text-[#0F172A] p-6 rounded-2xl shadow-lg"
        onSubmit={onSubmit}
      >
        <input
          type="text"
          placeholder="Add title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl px-4 py-3 mb-4 text-sm focus:ring-2 focus:ring-[#0E9594] outline-none"
        />

        <textarea
          placeholder="Write your note here"
          className="w-full bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl px-4 py-3 mb-4 text-sm resize-none focus:ring-2 focus:ring-[#0E9594] outline-none"
          rows="6"
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        <button 
          className="w-full bg-[#0E9594] hover:bg-[#0B6E6D] text-white py-3 rounded-xl font-medium transition"
        >
          Add Note
        </button>
      </form>
    </div>
  );
};

export default Main;
