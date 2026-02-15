import { useEffect, useState } from "react";

type AntiScreenshotProps = {
  children: React.ReactNode;
  user?: string;
  sessionId?: string;
};

export default function AntiScreenshot({
  children,
  user,
  sessionId,
}: AntiScreenshotProps) {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      setMessage("⚠️ Right click disabled!");
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // PrintScreen blur
      if (e.key === "PrintScreen") {
        document.body.classList.add("blur-md");
        setTimeout(() => {
          document.body.classList.remove("blur-md");
        }, 2000);

        setMessage("⚠️ Screenshot attempt detected!");
      }

      // Block Ctrl+P / Cmd+P
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
        e.preventDefault();
        setMessage("⚠️ Printing disabled!");
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="relative select-none">
      {children}

      {/* Watermark */}
      {(user || sessionId) && (
        <div className="pointer-events-none absolute bottom-2 right-2 text-xs text-gray-500 opacity-60">
          {user && <span>User: {user} </span>}
          {sessionId && <span>| Session: {sessionId}</span>}
        </div>
      )}

      {/* Dark Theme Modal */}
      {message && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md">
          <div className="relative w-[90%] max-w-md rounded-2xl bg-[#111111] border border-gray-800 shadow-[0_0_40px_rgba(255,255,255,0.05)] p-8 text-center">
            {/* Icon */}
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white/5 border border-white/10">
              <span className="text-2xl text-white">⚠</span>
            </div>

            {/* Title */}
            <h2 className="text-lg font-semibold text-white mb-2 tracking-wide">
              Action Restricted
            </h2>

            {/* Message */}
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              {message}
            </p>

            {/* Button */}
            <button
              onClick={() => setMessage(null)}
              className="w-full rounded-xl bg-white text-black py-3 font-medium transition-all duration-200 hover:bg-gray-200 active:scale-95"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
