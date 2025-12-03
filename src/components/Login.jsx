const LoginModal = ({ close, setUser }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.email.value.split("@")[0];
    setUser(name);
    close();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white border border-[#E2E8F0] p-6 rounded-xl w-80 shadow-lg">
        <h2 className="text-xl font-bold mb-4 text-[#0E9594]">Login</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            className="bg-[#F1F5F9] border border-[#E2E8F0] p-2 rounded outline-none focus:ring-2 focus:ring-[#0E9594]"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            className="bg-[#F1F5F9] border border-[#E2E8F0] p-2 rounded outline-none focus:ring-2 focus:ring-[#0E9594]"
            required
          />

          <button className="bg-[#0E9594] hover:bg-[#0B6E6D] text-white py-2 rounded transition">
            Login
          </button>
        </form>

        <button
          className="mt-3 text-[#0B6E6D] text-sm"
          onClick={close}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default LoginModal;
