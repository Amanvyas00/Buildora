export default function page() {
  return (
    <div className="flex justify-center items-center h-[600px] bg-gray-50">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md text-center">
        {/* Logo */}
        <div className="flex justify-center mb-2">
          <img
            src="/logo.png" // replace with your logo path
            alt="Bungalow Makers"
            className="h-14"
          />
        </div>

        {/* Title */}
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          Professional Enquiry
        </h2>
        <hr className="mb-6" />

        {/* Form */}
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="Email"
              className="w-1/2 border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Company / firm Name"
              className="w-1/2 border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-3">
            <input
              type="tel"
              placeholder="Contact no."
              className="w-1/2 border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select className="w-1/2 border rounded-xl p-3 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Select Profession</option>
              <option>Architect</option>
              <option>Engineer</option>
              <option>Contractor</option>
              <option>Interior Designer</option>
            </select>
          </div>

          <div className="flex gap-3">
            <select className="w-1/2 border rounded-xl p-3 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Select State</option>
              <option>Maharashtra</option>
              <option>Gujarat</option>
              <option>Madhya Pradesh</option>
            </select>
            <select className="w-1/2 border rounded-xl p-3 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Select City</option>
              <option>Mumbai</option>
              <option>Pune</option>
              <option>Indore</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-800 text-white font-medium py-3 rounded-xl hover:bg-blue-900 transition cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
