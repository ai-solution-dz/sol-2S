import { useIsMobile } from "@/hooks/use-mobile";
import ThemeToggle from "./ThemeToggle";
import { Button } from "@/components/ui/button";

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

const PhoneNav = () => {
  const isMobile = useIsMobile();
  if (!isMobile) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border p-2">
      <div className="grid grid-cols-2 gap-2">
        <Button variant="default" onClick={() => scrollToId("exercise1")}>التمرين 1</Button>
        <Button variant="default" onClick={() => scrollToId("exercise2")}>التمرين 2</Button>
        <Button variant="secondary" onClick={() => scrollToId("top")}>الأعلى</Button>
        <ThemeToggle />
      </div>
    </div>
  );
};

export default PhoneNav;
