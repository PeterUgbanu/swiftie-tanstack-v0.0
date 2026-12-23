import type { ComponentPropsWithoutRef } from "react";
import { APPLE_ICON, GOOGLE_ICON } from "#/lib/images";
import { cn } from "#/lib/utils";
import { Button } from "../ui/button";

interface SocialAuthButtonProps extends ComponentPropsWithoutRef<"button"> {
    socialType: "google" | "apple";
}

export function SocialAuthButton({socialType, className, onClick}: SocialAuthButtonProps) {
    const image = socialType === "apple"  ? APPLE_ICON : GOOGLE_ICON;
    const alt = socialType === "apple"  ? "apple" : "google";
    const text = socialType === "apple"  ? "Apple" : "Google";

    return (
        <Button variant="outline" className={cn("flex gap-x-3", className)} onClick={onClick}>
            <div className={`w-6 ${socialType === "apple" ? "invert dark:invert-0" : ""}`}>
                <img src={image} alt={`${alt} icon image`} />
            </div>
            <p className="hidden md:block text-lg font-semibold">Continue with {text}</p>
        </Button>
    );
}
