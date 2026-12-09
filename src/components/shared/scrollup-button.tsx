import { ArrowUp } from "lucide-react";
import { cn } from "#/lib/utils";
import { useEffect, useState } from "react";

export function ScrollUpButton() {
    const [showBackToTop, setShowBackToTop] = useState(false);
    useEffect(() => {
        const handleScroll = () => setShowBackToTop(window.scrollY > 300);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    
    return (
        <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={cn(
            "fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-primary/20 backdrop-blur-sm hover:bg-primary/30 border border-primary/40 flex items-center justify-center transition-all duration-300",
            showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            )}
            aria-label="Back to top"
        >
            <ArrowUp className="h-5 w-5 text-primary" />
        </button>
    );
}
