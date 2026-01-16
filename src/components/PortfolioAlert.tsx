import { useEffect, useRef, useState } from "react";

const PortfolioNotice = () => {
  const [show, setShow] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    // Fix for Vite + StrictMode
    if (initialized.current) return;
    initialized.current = true;

    const seen = localStorage.getItem("portfolio_notice_seen");
    if (!seen) {
      setShow(true);
    }
  }, []);

  const close = () => {
    localStorage.setItem("portfolio_notice_seen", "true");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-9999 bg-black/70 backdrop-blur-sm flex items-center justify-center">
      <div className="w-[90%] max-w-lg rounded-2xl bg-[#0A0A0A] p-6 text-white border border-white/10">
        <h3 className="text-xl font-semibold mb-3">
          Portfolio Notice
        </h3>

        <p className="text-gray-400 leading-relaxed text-sm">
          This portfolio contains conceptual and dummy projects created
          to showcase design and development skills.
          Some visuals and data are not from live client work.
        </p>

        <div className="mt-6 flex justify-end">
          <button
            onClick={close}
            className="px-5 py-2 rounded-lg bg-white text-black hover:bg-gray-200 transition"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioNotice;
