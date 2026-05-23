import { useState } from "react";

export default function SettingsModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState("theme");
  const [theme, setTheme] = useState("dark");
  const [notifications, setNotifications] = useState(true);
  const [email, setEmail] = useState("");
  const [members, setMembers] = useState([]);

  if (!isOpen) return null;

  const addMember = () => {
    if (email.trim()) {
      setMembers([...members, email]);
      setEmail("");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="w-[750px] h-[500px] bg-white dark:bg-zinc-900 rounded-2xl shadow-xl flex overflow-hidden">

        {/* LEFT MENU */}
        <div className="w-1/3 border-r border-gray-200 dark:border-gray-700 p-4 space-y-3">
          <h2 className="text-xl font-bold">Settings</h2>

          {["theme", "members", "notifications", "help"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-3 py-2 rounded-lg ${
                activeTab === tab
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}

          <button
            onClick={onClose}
            className="mt-6 text-red-500 text-sm"
          >
            Close
          </button>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex-1 p-6 overflow-y-auto">

          {/* THEME */}
          {activeTab === "theme" && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Theme Settings</h3>

              <div className="flex gap-4">
                <button
                  onClick={() => setTheme("light")}
                  className={`px-4 py-2 rounded ${
                    theme === "light" ? "bg-yellow-400" : "bg-gray-200"
                  }`}
                >
                  Light
                </button>

                <button
                  onClick={() => setTheme("dark")}
                  className={`px-4 py-2 rounded ${
                    theme === "dark" ? "bg-gray-800 text-white" : "bg-gray-200"
                  }`}
                >
                  Dark
                </button>
              </div>

              <p className="mt-4 text-sm text-gray-500">
                Current theme: {theme}
              </p>
            </div>
          )}

          {/* MEMBERS */}
          {activeTab === "members" && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Add Members</h3>

              <div className="flex gap-2">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  className="border p-2 rounded w-full"
                />
                <button
                  onClick={addMember}
                  className="bg-blue-500 text-white px-4 rounded"
                >
                  Add
                </button>
              </div>

              <ul className="mt-4 space-y-2">
                {members.map((m, i) => (
                  <li key={i} className="bg-gray-100 p-2 rounded">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Notifications
              </h3>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={() => setNotifications(!notifications)}
                />
                Enable Notifications
              </label>

              <p className="mt-3 text-sm text-gray-500">
                {notifications
                  ? "You will receive updates."
                  : "Notifications are turned off."}
              </p>
            </div>
          )}

          {/* HELP */}
          {activeTab === "help" && (
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Help & Support
              </h3>

              <div className="space-y-3 text-sm">
                <p>📘 Documentation: Learn how system works</p>
                <p>💬 Chat Support: Available 24/7 (mock)</p>
                <p>🐞 Report Issue: Send bug report email</p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}