import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

// Replace with your Cal.com link, e.g. "meet-savani/30min"
export const CAL_LINK = "https://cal.com/meet-savani/free-discovery-call";

const CalBooking = () => {
  useEffect(() => {
    // Preloads the embed so the first load feels faster
    (async () => {
      const cal = await getCalApi({ namespace: "booking" });
      cal("ui", { theme: "dark", hideEventTypeDetails: false });
    })();
  }, []);

  return (
    <div className="shadow-inner shadow-white/10 bg-[#0A0A0A] rounded-3xl p-4 sm:p-6">
      <h3 className="text-xl sm:text-2xl font-playfair mb-2">Book a Call</h3>
      <p className="text-gray-400 text-sm font-merriweather mb-4">
        Pick a time that works for you. Quick calls are free.
      </p>

      <div className="w-full h-150 rounded-2xl overflow-hidden">
        <Cal
          namespace="booking"
          calLink={CAL_LINK}
          style={{ width: "100%", height: "100%", overflow: "scroll" }}
          config={{ layout: "month_view", theme: "dark" }}
        />
      </div>
    </div>
  );
};

export default CalBooking;