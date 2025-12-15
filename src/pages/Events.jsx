export default function Events() {
  return (
    <div className="p-10 text-center bg-black min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6">Upcoming Events</h1>

      <div className="space-y-5">
        <div className="p-6 bg-gray-800 rounded-lg">
          <h2 className="text-xl font-semibold">Mumbai Concert</h2>
          <p>Date: 25 Jan 2026</p>
          <p>Location: Jio Garden</p>
        </div>

        <div className="p-6 bg-gray-800 rounded-lg">
          <h2 className="text-xl font-semibold">Delhi Live Show</h2>
          <p>Date: 10 Feb 2026</p>
          <p>Location: India Expo Center</p>
        </div>
      </div>
    </div>
  );
}
