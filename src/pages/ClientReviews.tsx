import { useMemo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Quote,
  Calendar,
  ArrowRight,
  ChevronDown,
  Star as StarIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { SEOHead } from "../components/SEOHead";
import { SEOContent } from "../components/SEOContent";
import { buildReviewSchema, buildBreadcrumbSchema } from "../utils/schema";
import { clients, getClientStats } from "../constants/clientsReviews";
import type { ClientReview } from "../constants/clientsReviews";
import { cn } from "../utils/cn";

/* ── Helpers ── */

const CARD_CLASS = cn(
  "shadow-inner shadow-white/20 border border-white/5 bg-[#0A0A0A]/60 backdrop-blur-sm hover:border-white/10 transition-all duration-300",
);

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

/* ── Count-up hook ── */

function useCountUp(
  target: number,
  duration: number = 1200,
  start: boolean = true,
) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, start]);

  return value;
}

/* ── Avatar ── */

const ReviewAvatar = ({ name, image }: { name: string; image?: string }) => {
  const hue =
    (name.charCodeAt(0) * 47 + name.charCodeAt(name.length - 1) * 13) % 360;

  if (image) {
    return (
      <img
        src={image}
        alt={`${name} client testimonial`}
        className="w-12 h-12 rounded-full object-cover shrink-0"
        loading="lazy"
      />
    );
  }

  return (
    <div
      className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-playfair font-bold text-sm"
      style={{
        background: `hsl(${hue}, 25%, 22%)`,
        color: `hsl(${hue}, 15%, 85%)`,
      }}
      aria-label={`${name} avatar`}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
};

/* ── Star Row ── */

const StarRow = ({ rating, size = 14 }: { rating: number; size?: number }) => (
  <div className="flex gap-1" aria-label={`Rated ${rating} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={size}
        className={cn(
          "transition-colors duration-200",
          i < rating
            ? "fill-yellow-500 text-yellow-500"
            : "fill-white/5 text-white/10",
        )}
      />
    ))}
  </div>
);

/* ── Rating Summary ── */

const RatingSummary = () => {
  const stats = getClientStats();
  const avg = parseFloat(stats.averageRating);
  const animatedAvg = useCountUp(avg, 1400);
  const animatedTotal = useCountUp(stats.totalClients, 1000);
  const animatedFiveStar = useCountUp(stats.fiveStarReviews, 1200);

  const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: clients.filter((c) => c.rating === star).length,
    pct:
      (clients.filter((c) => c.rating === star).length / clients.length) * 100,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.8 }}
      className={cn(
        "rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 mb-12",
        CARD_CLASS,
      )}
    >
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
        {/* Big average */}
        <div className="text-center shrink-0">
          <p className="text-5xl sm:text-6xl font-playfair font-black text-[#E1E1E1] tabular-nums">
            {animatedAvg.toFixed(1)}
          </p>
          <div className="flex justify-center my-3">
            <StarRow rating={Math.round(avg)} size={20} />
          </div>
          <p className="text-xs text-gray-500 font-inter tracking-wide">
            Based on {Math.round(animatedTotal)} reviews
          </p>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-32 bg-linear-to-b from-transparent via-white/10 to-transparent" />

        {/* Breakdown bars */}
        <div className="flex-1 w-full max-w-sm space-y-2">
          {ratingBreakdown.map((row) => (
            <div key={row.star} className="flex items-center gap-3">
              <span className="text-xs text-gray-500 font-inter w-8 shrink-0">
                {row.star}★
              </span>
              <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${row.pct}%` }}
                  transition={{
                    delay: 0.6,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full rounded-full bg-linear-to-r from-yellow-600 to-yellow-500"
                />
              </div>
              <span className="text-xs text-gray-500 font-inter w-6 text-right tabular-nums shrink-0">
                {row.count}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-32 bg-linear-to-b from-transparent via-white/10 to-transparent" />

        {/* Mini stats */}
        <div className="flex gap-6 md:flex-col md:gap-4 shrink-0">
          <div className="text-center">
            <p className="text-2xl font-black text-[#E1E1E1] tabular-nums">
              {Math.round(animatedTotal)}+
            </p>
            <p className="text-xs text-gray-500 font-inter">Total</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-[#E1E1E1] tabular-nums">
              {Math.round(animatedFiveStar)}
            </p>
            <p className="text-xs text-gray-500 font-inter">5-Star</p>
          </div>
        </div>

        {/* Recent feedback */}
        <div className="hidden md:block w-px h-32 bg-linear-to-b from-transparent via-white/10 to-transparent" />
        <div className="hidden md:block w-56 shrink-0">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] text-gray-500 font-mono tracking-[0.18em] uppercase">
              Recent feedback
            </p>
            <span className="text-[10px] text-[#D9DEC8]/70 font-inter">
              Latest
            </span>
          </div>
          <div className="space-y-3">
            {clients.slice(0, 2).map((review) => (
              <div key={review.id} className="flex items-start gap-2.5">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-gray-300 truncate">
                    {review.name}
                  </p>
                  <p className="text-[11px] text-gray-600 font-inter truncate">
                    {review.company}
                  </p>
                </div>
                <span className="ml-auto text-[11px] text-yellow-500 shrink-0">
                  {review.rating}.0
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ── Filter Bar ── */

type FilterRating = "all" | 5 | 4 | 3 | 2 | 1;
type SortMode = "recent" | "highest" | "lowest";

const FilterBar = ({
  filter,
  onFilterChange,
  sort,
  onSortChange,
  resultCount,
}: {
  filter: FilterRating;
  onFilterChange: (f: FilterRating) => void;
  sort: SortMode;
  onSortChange: (s: SortMode) => void;
  resultCount: number;
}) => {
  const filterOptions: { label: string; value: FilterRating }[] = [
    { label: "All", value: "all" },
    { label: "5★", value: 5 },
    { label: "4★", value: 4 },
    { label: "3★", value: 3 },
    { label: "2★", value: 2 },
    { label: "1★", value: 1 },
  ];

  const sortOptions: { label: string; value: SortMode }[] = [
    { label: "Most Recent", value: "recent" },
    { label: "Highest Rated", value: "highest" },
    { label: "Lowest Rated", value: "lowest" },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
      {/* Filter buttons */}
      <div className="flex items-center gap-4 flex-wrap">
        {filterOptions.map((opt) => (
          <motion.div
            key={String(opt.value)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="relative group"
          >
            {filter === opt.value && (
              <motion.div className="absolute -inset-1 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full" />
            )}
            <button
              onClick={() => onFilterChange(opt.value)}
              className={cn(
                "relative px-4 py-2 rounded-full text-xs font-inter sm:tracking-wider transition-all duration-300 overflow-hidden",
                filter === opt.value
                  ? "shadow-inner shadow-white/20 bg-[#0A0A0A] text-white"
                  : "shadow-inner shadow-white/10 bg-[#0F0F0F] text-gray-400",
              )}
            >
              {filter === opt.value && (
                <motion.div
                  className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                />
              )}
              <span className="relative z-10">{opt.label}</span>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Sort + count */}
      <div className="flex items-center gap-4">
        <span className="text-xs text-gray-500 font-inter hidden sm:inline">
          {resultCount} review{resultCount !== 1 ? "s" : ""}
        </span>
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortMode)}
            className="appearance-none pl-4 pr-10 py-2 rounded-full text-xs font-inter text-gray-300 bg-white/5 border border-white/5 hover:border-white/10 transition-colors duration-300 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#D9DEC8]/30"
            aria-label="Sort reviews"
          >
            {sortOptions.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                className="bg-[#0A0A0A] text-gray-300"
              >
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
};

/* ── Review Card ── */

const ReviewCard = ({
  review,
  index,
}: {
  review: ClientReview;
  index: number;
}) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.review.length > 180;
  const displayText =
    !isLong || expanded ? review.review : `${review.review.slice(0, 180)}…`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        delay: Math.min(index * 0.06, 0.5),
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className="group relative mb-4 sm:mb-5 md:mb-6 break-inside-avoid"
    >
      <div className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-linear-to-br from-white/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div
        className={cn(
          "relative h-full p-5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl flex flex-col",
          CARD_CLASS,
        )}
      >
        {/* Quote icon */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
          <Quote size={48} className="text-white" />
        </div>

        {/* Stars */}
        <div className="mb-4 sm:mb-5">
          <StarRow rating={review.rating} size={14} />
        </div>

        {/* Review text */}
        <p className="text-gray-300/90 text-sm sm:text-base leading-relaxed grow mb-4 font-inter relative z-10">
          "{displayText}"
        </p>

        {/* Read more */}
        {isLong && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs font-inter text-[#D9DEC8]/70 hover:text-[#D9DEC8] transition-colors duration-200 mb-4 self-start"
          >
            {expanded ? "Read less" : "Read more"}
          </button>
        )}

        {/* Divider */}
        <div className="w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent mb-4 sm:mb-5" />

        {/* Client info */}
        <div className="flex items-center gap-3 sm:gap-4">
          <ReviewAvatar name={review.name} image={review.image} />
          <div className="min-w-0 flex-1">
            <h4 className="text-sm sm:text-base font-semibold text-[#E1E1E1] truncate">
              {review.name}
            </h4>
            <p className="text-xs text-gray-500 truncate">{review.company}</p>
          </div>
          <span className="text-xs text-gray-500 font-inter shrink-0 flex items-center gap-1">
            <Calendar size={11} />
            {formatDate(review.date)}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

/* ── Main Page ── */

const ClientReviews = () => {
  const [filter, setFilter] = useState<FilterRating>("all");
  const [sort, setSort] = useState<SortMode>("recent");

  const processedReviews = useMemo(() => {
    let result = [...clients];

    if (filter !== "all") {
      result = result.filter((r) => r.rating === filter);
    }

    result.sort((a, b) => {
      switch (sort) {
        case "highest":
          return b.rating - a.rating;
        case "lowest":
          return a.rating - b.rating;
        case "recent":
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });

    return result;
  }, [filter, sort]);

  return (
    <>
      <SEOHead
        title="Meet Savani — Portfolio showcase"
        description="Read client reviews and testimonials for Meet Savani, a brand identity and UI/UX designer working with clients worldwide. 5-star rated by startups, agencies, and businesses for brand identity, UI/UX, pitch deck, and promotional design work."
        keywords={[
          "client reviews meet savani",
          "brand designer reviews",
          "design testimonials",
          "ui ux designer testimonials",
          "freelance designer reviews",
        ]}
        canonicalPath="/reviews"
        jsonLd={[
          buildReviewSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Reviews", path: "/reviews" },
          ]),
        ]}
      />
      <SEOContent as="section">
        <h1>Client Reviews — Meet Savani, Brand & UI/UX Designer</h1>
        <p>
          Meet Savani has earned a 5.0-star average rating from clients
          worldwide. Read testimonials from startups, agencies, SaaS companies,
          and e-commerce brands who have worked with Meet Savani for brand
          identity design, UI/UX design, pitch deck design, and promotional
          design projects.
        </p>
      </SEOContent>
      <motion.section
        id="reviews"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen pt-8 relative overflow-hidden"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-20">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-center mb-12 sm:mb-16"
          >
            <p className="text-xs font-mono tracking-[0.3em] text-gray-500 uppercase mb-4">
              Client Reviews
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-black mb-4 leading-tight">
              <span className="text-[#E1E1E1]">Excellence</span>{" "}
              <span className="text-gray-400 font-transcity font-normal sm:tracking-wider">
                Speaks
              </span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base md:text-lg text-center font-merriweather max-w-2xl mx-auto leading-relaxed">
              Building lasting partnerships through exceptional design and
              unwavering commitment to quality.
            </p>
          </motion.div>

          {/* Rating Summary */}
          <RatingSummary />

          {/* Filter + Sort */}
          <FilterBar
            filter={filter}
            onFilterChange={setFilter}
            sort={sort}
            onSortChange={setSort}
            resultCount={processedReviews.length}
          />

          {/* Reviews Grid */}
          <motion.div
            layout
            className="columns-1 md:columns-2 lg:columns-3 gap-4 sm:gap-5 md:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {processedReviews.map((review, index) => (
                <ReviewCard key={review.id} review={review} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          {processedReviews.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <StarIcon size={32} className="text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 font-inter text-sm">
                No reviews match this filter.
              </p>
            </motion.div>
          )}

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-20 text-center"
          >
            <div
              className={cn(
                "relative rounded-3xl p-10 sm:p-14 max-w-2xl mx-auto",
                CARD_CLASS,
              )}
            >
              <p className="text-gray-500 text-xs font-mono tracking-widest uppercase mb-3">
                Ready to work together?
              </p>
              <h3 className="text-2xl sm:text-3xl font-playfair font-black text-[#E1E1E1] mb-4 leading-tight">
                Let's build something{" "}
                <span className="text-gray-400 font-transcity sm:tracking-wider">
                  Great
                </span>
              </h3>
              <p className="text-gray-400 text-sm font-merriweather mb-8 max-w-md mx-auto leading-relaxed">
                Join the growing list of clients who've trusted me to craft
                designs that communicate clearly and convert.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block"
              >
                <Link
                  to="/contact"
                  className="relative group inline-flex items-center gap-3 h-12 px-8 rounded-full font-semibold overflow-hidden transition-all duration-300 border border-white/5 bg-[#0A0A0A] hover:border-white/10"
                >
                  <motion.div
                    className="absolute inset-0 bg-linear-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                      ease: "easeInOut",
                    }}
                  />
                  <span className="relative z-10 font-merriweather text-gray-300">
                    Start a Project
                  </span>
                  <motion.div
                    className="relative z-10"
                    animate={{ x: [0, 3, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <ArrowRight size={15} className="text-gray-300" />
                  </motion.div>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
};

export default ClientReviews;
