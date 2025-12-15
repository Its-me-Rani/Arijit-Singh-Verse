export default function Contact() {
  return (
    <div className="p-10 bg-black min-h-screen text-white flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">Contact Arijit Management</h1>

      <form className="w-80 space-y-4">
        <input className="w-full p-2 rounded bg-gray-800 text-white" placeholder="Your Name" />
        <input className="w-full p-2 rounded bg-gray-800 text-white" placeholder="Your Email" />
        <textarea className="w-full p-2 rounded bg-gray-800 text-white" placeholder="Message"></textarea>

        <button className="w-full p-2 bg-white text-black rounded font-semibold">
          Send Message
        </button>
      </form>
    </div>
  );
}
