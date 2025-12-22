const handlePhoneClick = () => {
    window.location.href = "https://wa.me/9824357565";
  };

  const handleEmailClick = () => {
    window.location.href = "";
  };

  const handleLinkedinClick = () => {
    window.open("https://www.linkedin.com/in/meet-savani-30088931b/", "_blank");
  };

  const handleCallClick = () => {
    window.location.href = "tel:+919824357565";
  };


  {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
        >
          <motion.div className="w-1 h-2 rounded-full bg-muted-foreground/50" />
        </motion.div>
      </motion.div>