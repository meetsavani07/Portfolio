<div className="flex flex-wrap justify-center gap-5 mb-12">
  {categories.map((category) => (
    <motion.div
      key={category}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative"
    >
      <button
        onClick={() => setFilter(category)}
        className={`group relative px-6 py-2 text-sm uppercase tracking-[0.18em] transition-all duration-300
          ${
            filter === category
              ? "text-white"
              : "text-white/40 hover:text-white/80"
          }`}
      >
        {/* Top Line */}
        <span
          className={`absolute left-0 top-0 h-[1px] w-full origin-left transition-transform duration-500
            ${
              filter === category
                ? "scale-x-100 bg-white"
                : "scale-x-0 bg-white/40 group-hover:scale-x-100"
            }`}
        />

        {/* Bottom Line */}
        <span
          className={`absolute left-0 bottom-0 h-[1px] w-full origin-right transition-transform duration-500
            ${
              filter === category
                ? "scale-x-100 bg-white"
                : "scale-x-0 bg-white/40 group-hover:scale-x-100"
            }`}
        />

        <span className="relative z-10">
          {category === "all" ? "All Projects" : category}
        </span>
      </button>
    </motion.div>
  ))}
</div>
