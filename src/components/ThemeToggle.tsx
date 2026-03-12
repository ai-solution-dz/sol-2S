import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const current = resolvedTheme || theme;
  const isDark = current === "dark";
  return (
    <Button
      variant="secondary"
      className="w-full sm:w-auto"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? "وضع النهار" : "وضع الليل"}
    </Button>
  );
};

export default ThemeToggle;
