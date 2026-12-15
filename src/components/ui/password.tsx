import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "#/lib/utils";
import { Input } from "./input";


export function PasswordInput({className, ...props}: React.InputHTMLAttributes<HTMLInputElement>) {
    const [show, setShow] = useState(false);

    return (
        <div className={cn("relative", className)}>
            <Input {...props} type={show ? "text" : "password"}  
            className={cn("pr-10 bg-auth-input-bg shadow-sm placeholder:text-sm sm:placeholder:text-base",
                show ? "text-sm sm:text-lg": "text-3xl leading-none pb-1 placeholder-shown:text-sm sm:placeholder-shown:text-base"
            )}/>
            <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={show ? "Hide password" : "Show password"}
            >
                {show ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
            </button>
        </div>
    );
}