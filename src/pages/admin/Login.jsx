import { useState } from "react";
import { loginAdmin, registerAdmin } from "../../api/api";
import { saveToken } from "../../auth";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Register fields
  const [fullName, setFullName] = useState("");
  const [newUser, setNewUser] = useState("");
  const [newPass, setNewPass] = useState("");
  const [notification, setNotification] = useState(null);

  const nav = useNavigate();

  function showNotification(message, type = "success") {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }

  async function submit(e) {
    debugger;
    e.preventDefault();
    try {
      const res = await loginAdmin({ Username: username, Password: password  });
      saveToken(res.token);
      nav("/admin");
    } catch (err) {
      showNotification("Login failed", "error");
    }
  }

  async function createUser(e) {
    e.preventDefault();
    try {
      const res = await registerAdmin({
        Username: newUser,
        Password: newPass,
        FullName: fullName
      });

      showNotification("User Created Successfully!", "success");
      setFullName("");
      setNewUser("");
      setNewPass("");
    } catch (err) {
      showNotification("User Creation Failed", "error");
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded space-y-10">

      {/* Notification */}
      {notification && (
        <div
          className={`fixed top-4 right-4 px-4 py-3 rounded shadow-lg text-white z-50 animate-pulse ${
            notification.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {notification.message}
        </div>
      )}

      {/* LOGIN */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Admin Login</h2>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="p-2 border rounded"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="p-2 border rounded"
          />
          <button className="bg-red-600 text-white py-2 rounded hover:bg-red-700">
            Login
          </button>
        </form>
      </div>

      {/* REGISTER */}
      <div className="pt-5 border-t">
        <h3 className="text-xl font-semibold mb-3">Create New Admin User</h3>
        <form onSubmit={createUser} className="flex flex-col gap-3">

          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full Name"
            className="p-2 border rounded"
          />

          <input
            value={newUser}
            onChange={(e) => setNewUser(e.target.value)}
            placeholder="Username"
            className="p-2 border rounded"
          />

          <input
            type="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            placeholder="Password"
            className="p-2 border rounded"
          />

          <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700">
            Create User
          </button>
        </form>
      </div>
    </div>
  );
}
