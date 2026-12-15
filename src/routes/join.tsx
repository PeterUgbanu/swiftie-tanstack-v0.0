import { createFileRoute } from '@tanstack/react-router';
import {
    ARTISAN_USER_IMAGE, REGULAR_USER_IMAGE, ARC_STROKES,
    FILLED_PURPLE_DOT_GRID, FILLED_YELLOW_DOT_GRID
} from '#/lib/images';
import { Button } from '#/components/ui/button';
import { MarketingShell } from '#/components/shared/marketing-shell';


interface SwiftieServiceComponentProp {
    userType: "artisan" | "user";
    textContent: string;
    buttonText: string;
    image: string;
    textToRight?: boolean;
}

function SwiftieServiceComponent(props: SwiftieServiceComponentProp) {
    return (
        <div className={`mb-10 sm:mb-20 md:flex items-center md:gap-x-10 ${props.textToRight ? "md:flex-row-reverse" : ""}`}>
            <div className="flex-1">
                <p className="font-bold text-lg sm:text-2xl purple-text-gradient">
                    As an <span className="text-(--primary-orange)">&nbsp;{props.userType}</span>
                </p>
                <p className="text-sm sm:text-base lg:text-xl mb-8 mt-4">{props.textContent}</p>
                <div className="hidden w-42 sm:w-64 md:block"><Button className="w-42">{props.buttonText}</Button></div>
            </div>
            <div className={`flex items-start gap-2 ${props.textToRight ? "" : "flex-row-reverse"}`}>
                <div className="w-42 md:hidden"><Button className="w-42">{props.buttonText}</Button></div>
                <div className="relative flex-1 w-32 md:w-56 sm:w-80 lg:w-80">
                <div className="w-32 md:w-56 sm:w-80 lg:w-80 z-1 relative">
                    <img src={props.image} alt="user type image" className="object-cover w-32 md:w-56 sm:w-80 lg:w-80" />
                </div>
                <div className={`absolute bottom-2 ${props.textToRight ? "left-1 sm:left-5" : "left-20 sm:left-44 md:left-24 lg:left-44"}`}>
                    <img
                    src={props.userType === "artisan" ? FILLED_YELLOW_DOT_GRID : FILLED_PURPLE_DOT_GRID}
                    alt="filled grid" className="object-cover w-12 md:w-16 sm:w-24 lg:w-24"
                    />
                </div>
                </div>
            </div>
        </div>
    );
}

export const Route = createFileRoute('/join')({ component: Join })

function Join() {
    return (
        <MarketingShell>
            <div className="px-6 flex flex-col items-center justify-center md:px-20">
                <div className="w-full max-w-5xl">
                    <SwiftieServiceComponent
                    userType="artisan" buttonText="Get started as an artisan" image={ARTISAN_USER_IMAGE}
                    textContent="An artisan is someone who would render services and get paid on the swiftie platform. As an artisan, you are expected to provide details of service or services you offer and attach a proof to it."
                    />
                    <SwiftieServiceComponent
                    userType="user" buttonText="Get started as a user" image={REGULAR_USER_IMAGE}
                    textContent="As a user, you are allowed to book services of artisans and pay for the services provided. You can also drop reviews of services provided by an artisan."
                    textToRight={true}
                    />
                </div>
                <div className="relative flex md:justify-center sm:mt-20">
                    <div className="absolute w-44 sm:w-md right-0 sm:-top-20">
                        <img src={ARC_STROKES} alt="filled grid" className="object-cover w-full" />
                    </div>
                </div>
            </div>
        </MarketingShell>
    );
}