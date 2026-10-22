import { useEffect } from "react";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

const CalEmbed: React.FC = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.textContent = `
      (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
      Cal("init", "free-discovery-call", {origin:"https://app.cal.com"});
      Cal.config = Cal.config || {};
      Cal.config.forwardQueryParams = true;

      Cal.ns["free-discovery-call"]("inline", {
        elementOrSelector:"#my-cal-inline-free-discovery-call",
        config: {"layout":"month_view","useSlotsViewOnSmallScreen":"true"},
        calLink: "meet-savani/free-discovery-call",
      });

      Cal.ns["free-discovery-call"]("ui", {"cssVarsPerTheme":{"light":{"cal-brand":"#0A0A0A"},"dark":{"cal-brand":"#fafafa"}},"hideEventTypeDetails":false,"layout":"month_view"});
    `;
    document.body.appendChild(script);

    return () => {
      const container = document.getElementById("my-cal-inline-free-discovery-call");
      if (container) container.innerHTML = "";
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.6 }}
      className="mb-12"
    >
      <div className="flex items-center gap-3 mb-6 justify-center">
        <div className="p-3 bg-[#0F0F0F] shadow-inner shadow-white/20 rounded-full">
          <CalendarDays className="text-slate-100" size={24} />
        </div>
        <h3 className="text-xl sm:text-2xl font-playfair">
          Book a Meeting
        </h3>
      </div>
      <p className="text-gray-500 text-sm sm:text-base font-merriweather text-center max-w-2xl mx-auto mb-8">
        Prefer a face-to-face? Pick a time that works for you and we'll
        discuss your project over a call.
      </p>
      <div className="shadow-inner shadow-white/10 bg-[#0A0A0A] rounded-3xl backdrop-blur-xs p-2 sm:p-4">
        <div
          id="my-cal-inline-free-discovery-call"
          style={{ width: "100%", height: "100%", overflow: "scroll" }}
          className="cal-embed-container rounded-2xl"
        />
      </div>
    </motion.div>
  );
};

export default CalEmbed;
 