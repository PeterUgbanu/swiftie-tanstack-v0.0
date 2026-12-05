
import { useEffect, useState } from "react";
import { FACEBOOK_ICON, INSTAGRAM_ICON, LINKEDIN_ICON, SWIFTIE_LOGO } from "@/lib";

export function Footer() {
    const [year, setYear] = useState<number | null>(null);
    useEffect(() => setYear(new Date().getFullYear()), []);

    return (
        <footer className="bg-background">
            <div className="max-w-6xl mx-auto px-6 py-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <img src={SWIFTIE_LOGO} alt="Swiftie logo" className="h-10 lg:h-16 w-auto" />
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="#" aria-label="Instagram" className="hover:opacity-80 transition-opacity">
                        <div className="w-6 sm:w-8">
                            <img src={INSTAGRAM_ICON} alt="Instagram icon" className="object-cover w-6 sm:w-8" />
                        </div>
                        </a>
                        <a href="#" aria-label="LinkedIn" className="hover:opacity-80 transition-opacity">
                        <div className="w-6 sm:w-8">
                            <img src={LINKEDIN_ICON} alt="LinkedIn icon" className="object-cover w-6 sm:w-8" />
                        </div>
                        </a>
                        <a href="#" aria-label="Facebook" className="hover:opacity-80 transition-opacity">
                        <div className="w-6 sm:w-8">
                            <img src={FACEBOOK_ICON} alt="Facebook icon" className="object-cover w-6 sm:w-8" />
                        </div>
                        </a>
                    </div>
                </div>
            </div>
            <div className="border-t border-border">
                <div className="max-w-6xl mx-auto px-6 py-4">
                    <p className="text-center text-sm text-muted-foreground">
                        © { year ?? "2026"} Swiftie. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
