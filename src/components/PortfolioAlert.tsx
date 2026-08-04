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
        <h3 className="text-xl font-semibold mb-3">Portfolio Update Notice</h3>
        <p className="text-gray-400 leading-relaxed text-sm text-justify">
          I'm currently updating and improving my portfolio to provide a better
          user experience (UX) and user interface (UI). During this process,
          some pages, layouts, or project previews may be temporarily incomplete
          or may not display as intended.
          <br /><br />
          All projects, concepts, and client information showcased in this
          portfolio are based on real work and current collaborations. However,
          to protect client privacy or because some assets are still being
          updated, a few images are temporary placeholders and may not represent
          the final visuals.
          <br /><br />
          Thank you for your patience and for visiting my portfolio. I
          appreciate your understanding as I continue to enhance the experience.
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
