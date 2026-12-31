import { useEffect, useState } from "react";
import { API_BASE_URL } from "../../config";

export default function AdminContact() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMessages() {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE_URL}/api/contactus`);
        if (!res.ok) throw new Error("Failed to fetch messages");
        const data = await res.json();
        setMessages(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load messages");
      } finally {
        setLoading(false);
      }
    }

    fetchMessages();
  }, []);

  return (
    <div className="p-6 md:p-10 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-red-600">Contact Messages</h2>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-6 border-b">
          <p className="text-sm text-gray-600">All messages received from the contact form.</p>
        </div>

        {loading ? (
          <div className="p-6 text-center">Loading messages...</div>
        ) : error ? (
          <div className="p-6 text-center text-red-500">{error}</div>
        ) : messages.length === 0 ? (
          <div className="p-6 text-center text-gray-600">No messages received yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 text-left">Name</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">Message</th>
                  <th className="p-4 text-left">Received</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((m) => (
                  <tr key={m.id} className="border-b hover:bg-gray-50 align-top">
                    <td className="p-4 align-top">
                      <div className="font-medium">{m.name}</div>
                    </td>
                    <td className="p-4 align-top">
                      <div className="text-sm text-gray-600">{m.email}</div>
                    </td>
                    <td className="p-4 align-top">
                      <div className="text-gray-700 whitespace-pre-wrap">{m.message}</div>
                    </td>
                    <td className="p-4 align-top">
                      <div className="text-sm text-gray-500">{new Date(m.createdAt).toLocaleString()}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
