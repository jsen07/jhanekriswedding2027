import React, { useEffect, useMemo, useState } from "react";
export const useKeyboardOpen = () => {
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const viewport = window.visualViewport;

      if (!viewport) return;

      setKeyboardOpen(window.innerHeight - viewport.height > 150);
    };

    window.visualViewport?.addEventListener("resize", handleResize);

    handleResize();

    return () => {
      window.visualViewport?.removeEventListener("resize", handleResize);
    };
  }, []);

  return keyboardOpen;
};
