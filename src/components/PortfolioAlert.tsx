import { useEffect, useState } from "react";

const PortfolioNotice = () => {
  const [show, setShow] = useState(false);

  // Show popup every time Portfolio page loads
  useEffect(() => {
    setShow(true);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-9999 bg-black/70 backdrop-blur-sm flex items-center justify-center">
      <div className="w-[90%] max-w-lg rounded-2xl bg-[#0A0A0A] p-6 text-white border border-white/10">
        <h3 className="text-xl font-semibold mb-3">Portfolio Notice</h3>

        <p className="text-gray-400 leading-relaxed text-sm">
          Conceptual and dummy projects made to highlight design and development
          abilities are included in this portfolio. Some of the data and images
          are not from actual client work. Update all real data in a few days.
        </p>
        <p className="text-gray-400 leading-relaxed text-sm mt-5">
            Project Image Is Real
        </p>
        <div className="mt-6 flex justify-end">
          <button
            onClick={() => setShow(false)}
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
