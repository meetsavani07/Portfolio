import { useEffect } from 'react';

type AntiScreenshotProps = {
  children: React.ReactNode;
  user?: string;   // optional user info for watermark
  sessionId?: string; // optional session info
};

export default function AntiScreenshot({ children, user, sessionId }: AntiScreenshotProps) {
  useEffect(() => {
    // Disable right-click
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      alert("⚠️ Right click disabled!");
    };

    // Blur effect on PrintScreen
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen") {
        const body = document.querySelector("body");
        if (body) {
          body.classList.add("blur-sm");
          setTimeout(() => body.classList.remove("blur-sm"), 2000);
        }
      }

      // Block Ctrl+P / Cmd+P (print)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
        e.preventDefault();
        alert("⚠️ Printing disabled!");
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
      {/* Actual Page Content */}
      {children}

      {/* Small user/session watermark */}
      {(user || sessionId) && (
        <div className="pointer-events-none absolute bottom-2 right-2 text-xs text-gray-500 opacity-60">
          {user && <span>User: {user} </span>}
          {sessionId && <span>| Session: {sessionId}</span>}
        </div>
      )}
    </div>
  );
}
