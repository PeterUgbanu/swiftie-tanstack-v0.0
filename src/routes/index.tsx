import { createFileRoute } from '@tanstack/react-router';
import {useEffect, useState} from "react";
import { ArrowUp, ChevronDown, ChevronUp, Menu, X } from "lucide-react";
import { 
    ARC_STROKES, ARTISAN_USER_IMAGE, CLEANING_IMAGE, cn, CONTACT_US_IMAGE, CROOKED_ARC, 
    CURVED_UNDERLINER, EASE_TO_USE, ELECTRICAL_IMAGE, FILLED_PURPLE_DOT_GRID, FILLED_YELLOW_DOT_GRID, 
    GET_SERVICE_PROVIDER, GOOGLE_PLAY_ICON, HERO_IMAGE, LAUNDRY_IMAGE, PAID_ON_SERVICE, PAINTING_IMAGE, 
    PLUMBING_IMAGE, REGULAR_USER_IMAGE, REPAIRS_IMAGE, SATELLITE_IMAGE, SWIFTIE_LOGO, SWIRLE, YELLOW_DOT_GRID 
} from '#/lib';
import { Button } from '#/components/ui/button';
import { Input } from "#/components/ui/input";
import { Label } from "#/components/ui/label";
import { Footer } from '#/components/shared/footer';
import type { 
    FAQItemProp, ServiceTypeProp, 
    SwiftieServiceComponentProp, WhySwiftieItemProp 
} from '#/lib/props';
import { ToggleThemeButton } from '#/components/shared/theme-button';



function FAQItem(props: FAQItemProp) {
    return (
        <div className="p-2.5 bg-secondary dark:bg-secondary border border-border rounded-lg mx-6 z-0">
            <div onClick={props.setIsOpen} className="flex items-center justify-between cursor-pointer">
                <p className="font-bold text-sm sm:text-base md:text-lg text-foreground">{props.question}</p>
                <div>
                    {props.isOpen
                        ? <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-primary" />
                        : <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-primary" />
                    }
                </div>
            </div>
            <p className={`${props.isOpen ? "block" : "hidden"} mt-2 text-sm sm:text-base text-muted-foreground`}>{props.answer}</p>
        </div>
    );
}

function ServiceType(props: ServiceTypeProp) {
    return (
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
            <div className="flex-1 text-left">
                <p className="font-bold text-lg sm:text-xl lg:text-2xl mb-2.5 purple-text-gradient">{props.title}</p>
                <p className="text-sm sm:text-base xl:text-xl">{props.contentTitle}</p>
                <p className="text-sm sm:text-base xl:text-xl">{props.content}</p>
            </div>
            <div className="w-40 sm:w-52 md:w-50 xl:w-64">
                <img src={props.image} alt="service person" className="object-contain mx-auto" />
            </div>
        </div>
    );
}

function WhySwiftieItem(props: WhySwiftieItemProp) {
    return (
        <div className="flex gap-6 sm:gap-16 lg:gap-24 items-center justify-around my-4 px-3">
            {props.placeTextLeft && (
                <div className="w-32 sm:w-56 lg:w-72 xl:w-96">
                <p className="text-sm sm:text-xl xl:text-2xl text-white font-bold mb-2">{props.textTitle}</p>
                <p className="text-xs sm:text-base xl:text-xl md:font-semibold text-white/90">{props.textContent}</p>
                </div>
            )}

            <div className="relative my-8">
                <div className={`w-40 h-24 sm:w-56 sm:h-36 md:w-72 md:h-44 xl:w-md xl:h-64 ${props.placeTextLeft ? "-rotate-25" : "rotate-25"} absolute top-2 left-0 ${props.borderToUse}`}></div>
                <div className="w-40 h-24 sm:w-56 sm:h-36 md:w-72 md:h-44 xl:w-md xl:h-64 relative">
                <img src={props.image} alt="why use swiftie image" className="object-cover z-0 w-40 h-24 sm:w-56 sm:h-36 md:w-72 md:h-44 xl:w-md xl:h-64" />
                </div>
            </div>

            {!props.placeTextLeft && (
                <div className="w-32 sm:w-56 lg:w-72 xl:w-96">
                <p className="text-sm sm:text-xl xl:text-2xl text-white font-bold mb-2">{props.textTitle}</p>
                <p className="text-xs sm:text-base xl:text-xl md:font-semibold text-white/90">{props.textContent}</p>
                </div>
            )}
        </div>
    );
}

function AppDownloadButton() {
    return (
        <div className="bg-(--playstore-button-bg) max-w-60 flex items-center gap-4 p-2 sm:p-3 rounded-lg border-2 border-white">
            <div className="w-8 sm:w-10">
                <img src={GOOGLE_PLAY_ICON} alt="play or app store icon" className="object-contain w-8 sm:w-10" />
            </div>
            <p className="text-xs sm:text-sm text-[#F8F7F7]">Get it on <br /><span className="font-semibold">Google Play</span></p>
        </div>
    );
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

export const Route = createFileRoute('/')({ component: Home })

function Home() {
    const [currentRoute, setCurrentRoute] = useState("home");
    const [openMenu, setMenuOpen] = useState(false);
    const [openFirstFAQ, setOpenFirstFAQ] = useState(false);
    const [openSecondFAQ, setOpenSecondFAQ] = useState(false);
    const [openThirdFAQ, setOpenThirdFAQ] = useState(false);
    const [openFourthFAQ, setOpenFourthFAQ] = useState(false);

    const [showBackToTop, setShowBackToTop] = useState(false);
    useEffect(() => {
        const handleScroll = () => setShowBackToTop(window.scrollY > 300);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const setRoute = (route: string, hideMenu = false) => {
        if (hideMenu) setMenuOpen(false);
        setCurrentRoute(route);
    };
    return (
        <div className="min-h-screen bg-background">
            <div className="relative flex flex-col py-6">
                <div className="flex items-center justify-between mb-8 px-6 md:px-12">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => setRoute("home")}>
                    <img src={SWIFTIE_LOGO} alt="swiftie africa logo" className="h-10 lg:h-16 w-auto" />
                </div>
                <div className="hidden sm:flex gap-4 items-center">
                    {["home", "services", "join", "about", "contact"].map((route) => (
                    <p
                        key={route}
                        onClick={() => setRoute(route)}
                        className={`cursor-pointer font-semibold md:text-xl hover:text-primary px-2.5
                        ${currentRoute === route ? "text-(--primary-orange)" : "text-foreground"}`}
                    >
                        {route === "join" ? "Join Swiftie" : route.charAt(0).toUpperCase() + route.slice(1)}
                    </p>
                    ))}
                </div>
                <div className="hidden lg:block">
                    <Button>Get Started</Button>
                </div>
                <div className="flex items-center gap-2">
                    <ToggleThemeButton />
                    <div
                    onClick={() => setMenuOpen(!openMenu)}
                    className="w-8 h-8 bg-(--primary-orange) sm:hidden rounded-full p-2 flex items-center justify-center cursor-pointer"
                    >
                        {openMenu ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4 text-white" />}
                    </div>
                </div>
                </div>
                {openMenu && (
                <div className="absolute bg-background dark:bg-background z-50 w-full h-screen top-18 flex flex-col gap-4 flex-1 px-8 py-6">
                    {["home", "services", "join", "about", "contact"].map((route) => (
                    <p
                        key={route}
                        onClick={() => setRoute(route, true)}
                        className={`cursor-pointer font-semibold md:text-xl hover:text-primary px-2.5 
                        ${currentRoute === route ? "text-(--primary-orange)" : "text-foreground"}`}
                    >
                        {route === "home" ? "Home" : route === "join" ? "Join Swiftie" : route.charAt(0).toUpperCase() + route.slice(1)}
                    </p>
                    ))}
                    <div>
                    <Button>Get Started</Button>
                    </div>
                </div>
                )}
            </div>

            {/* Home */}
            {currentRoute === "home" && (
                <div>
                {/* Hero Section */}
                <section className="flex flex-col lg:flex-row items-center justify-center gap-8 px-6 md:px-20 py-12">
                    <div className="flex-1 max-w-2xl">
                    <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight">
                        The <span className="purple-text-gradient">Quickest </span> way to get nearby
                        <span className="orange-text-gradient">
                        &nbsp;Services
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground mt-6">
                        Get skilled workers at your fingertips <br className="hidden lg:block" />with swiftie.
                    </p>
                    <div className="lg:hidden mt-5">
                        <Button>Get Started</Button>
                    </div>
                    <div className="mt-6 mb-4">
                        <p className="text-base sm:text-lg">
                            Download the Swiftie app <br className="hidden lg:block" />now to get started
                        </p>
                    </div>
                    <AppDownloadButton />
                    </div>

                    <div className="flex items-center justify-center w-full max-w-md md:max-w-lg">
                        <img src={HERO_IMAGE} alt="hero image" className="object-contain w-full h-auto" />
                    </div>
                </section>

                {/* Why Swiftie */}
                <section className="px-2 mt-12 overflow-y-clip overflow-x-clip relative purple-gradient flex flex-col items-center text-white">
                    <div className="absolute top-0 left-0">
                        <img src={YELLOW_DOT_GRID} alt="yellow dotted grid" />
                    </div>
                    <div className="relative mt-7 mb-9">
                    <h2 className="font-bold text-3xl md:text-4xl">
                        Why <span className="text-(--primary-orange)">&nbsp;Swiftie?</span>
                    </h2>
                    <div className="absolute w-24 h-6 sm:w-36 sm:h-10 top-8 right-0 sm:top-12 sm:right-8">
                        <img src={CURVED_UNDERLINER} alt="curved underline" className="object-contain w-full h-full" />
                    </div>
                    </div>
                    <div>
                    <WhySwiftieItem
                        placeTextLeft={false} image={GET_SERVICE_PROVIDER} textTitle="Get a service provider in minutes" borderToUse="orange-gradient-border"
                        textContent="We provide artisans within minutes of your request after booking has been made."
                    />
                    <WhySwiftieItem
                        placeTextLeft={true} image={EASE_TO_USE} textTitle="Easy to use" borderToUse="red-gradient-border"
                        textContent="Choose a place, make an artisan request, schedule a meeting, and your selected artisan will take care of your demand."
                    />
                    <WhySwiftieItem
                        placeTextLeft={false} image={PAID_ON_SERVICE} textTitle="Get paid as you deliver services" borderToUse="yellow-gradient-border"
                        textContent="Choose a place, make an artisan request, schedule a meeting, and your selected artisan will take care of your demand."
                    />
                    </div>
                    <div className="absolute bottom-0 right-0">
                        <img src={YELLOW_DOT_GRID} alt="yellow dotted grid" />
                    </div>
                </section>

                {/* FAQs */}
                <div className="flex items-center justify-center">
                    <div className="relative flex flex-col gap-4 mt-12 w-full max-w-6xl px-2 sm:px-4 md:px-20">
                    <p className="font-semibold text-center text-sm mb-1 sm:text-base md:text-lg">Got Questions?</p>
                    <p className="font-bold text-center text-base sm:text-lg md:text-xl">Frequently asked questions</p>
                    <div className="hidden sm:block absolute -top-8 -left-6 w-24 sm:w-36">
                        <img src={CROOKED_ARC} alt="FAQs arc image" className="object-cover w-full" />
                    </div>
                    <FAQItem
                        question="What is Swiftie?" isOpen={openFirstFAQ} setIsOpen={() => setOpenFirstFAQ(!openFirstFAQ)}
                        answer="Swiftie is an all-in-one marketplace where you can request the services of handymen and artisans close to your location from anywhere in the world in a few clicks."
                    />
                    <FAQItem
                        question="How to use Swiftie?" isOpen={openSecondFAQ} setIsOpen={() => setOpenSecondFAQ(!openSecondFAQ)}
                        answer="Download, Create account, Find a service, Place an order"
                    />
                    <FAQItem
                        question="How do I cancel a booking?" isOpen={openThirdFAQ} setIsOpen={() => setOpenThirdFAQ(!openThirdFAQ)}
                        answer="To cancel a booking, click the bookings menu on the home screen. Then you move over to upcoming and then cancel your booking."
                    />
                    <FAQItem
                        question="Is Swiftie free?" isOpen={openFourthFAQ} setIsOpen={() => setOpenFourthFAQ(!openFourthFAQ)}
                        answer="Yes, Swiftie is free. However, you have to pay for services being given by artisans"
                    />
                    </div>
                </div>
                </div>
            )}

            {/* Services */}
            {currentRoute === "services" && (
                <div className="px-6 flex flex-col items-center justify-center md:px-20">
                    <p className="font-bold text-base md:text-lg">
                        At <span className="purple-text-gradient">Swiftie, </span>we offer various services. These services are listed out below.
                    </p>
                    <div className="w-full max-w-7xl mt-10 grid grid-cols-1 lg:grid-cols-2 gap-y-8 lg:gap-y-14 lg:gap-x-14 items-baseline">
                        <ServiceType title="Cleaning" image={CLEANING_IMAGE} contentTitle="The cleaning services we offer includes:" content="House, Office, Pool, Bathroom, Toilet cleaning, etc." />
                        <ServiceType title="Laundry" image={LAUNDRY_IMAGE} contentTitle="The laundry services we offer includes:" content="Washing of duvets, bed sheets, shirts and trousers. We also offer Ironing services." />
                        <ServiceType title="Repairs" image={REPAIRS_IMAGE} contentTitle="The repairing services we offer includes:" content="Laptop, Phone, AC, Car, Generator, Motorcycle repairs, etc." />
                        <ServiceType title="Painting" image={PAINTING_IMAGE} contentTitle="The painting services we offer includes:" content="Exterior, Interior, Building, Office painting etc." />
                        <ServiceType title="Plumbing" image={PLUMBING_IMAGE} contentTitle="The Plumbing services we offer includes:" content="pipe fixing, sinks installation, toilet fixing etc." />
                        <ServiceType title="Electrical" image={ELECTRICAL_IMAGE} contentTitle="The electrical services we offer includes:" content="Wiring, lighting, socket installation, fault diagnosis, and more." />
                        <ServiceType title="Satelite TV" image={SATELLITE_IMAGE} contentTitle="The Satelite Tv Installation services we offer includes:" content="Installation and maintenance, etc." />
                    </div>
                </div>
            )}

            {/* Join Swiftie */}
            {currentRoute === "join" && (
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
            )}

            {/* About Us */}
            {currentRoute === "about" && (
                <div className="px-6 flex flex-col justify-center items-center md:px-20">
                    <div className="w-full max-w-7xl">
                        <p className="text-xl md:text-2xl md:text-center font-bold purple-text-gradient mb-2">About Swiftie</p>
                        <p className="md:text-lg">Swiftie is an all-in-one marketplace where you can request the services of handymen and artisans close to your location from anywhere in the world in a few clicks.</p>
                        <p className="text-xl md:text-2xl md:text-center font-bold purple-text-gradient mt-8 mb-2">Who we serve and what we offer</p>
                        <p className="md:text-lg">Swiftie serves as a mediator between customers looking for artisans and artisans looking for customers. As a result, swiftie serves everyone looking for a service provider or an artisan to offer a particular service and also serves artisans looking to make extra and to put their services out to the public.</p><br />
                        <p className="md:text-lg">Swiftie offers artisans an online platform to advertise their craft and also earn. With nothing less than 20,000 customers, artisans are sure of getting their craft seen.</p><br />
                        <p className="md:text-lg">We also offer the best artisans to customers who are looking to get a task done or a service provided.</p>
                        <p className="text-xl md:text-2xl md:text-center font-bold purple-text-gradient mt-8 mb-2">Swiftie's principles</p>
                        <ul className="space-y-4 list-disc pl-4 md:pl-8 pr-2 mb-10 md:text-lg">
                            <li>At Swiftie, honesty, openness, integrity, and superior craftsmanship are our guiding principles.</li>
                            <li>Honesty is the cornerstone of our business practices, not merely because it is the best policy. We don't defraud our customers or artisans.</li>
                            <li>Inclusion and Safety - Anyone who wants to use our platform to connect with artisans that specialize in a variety of crafts is welcome to do so. We guarantee our users' security.</li>
                            <li>Fairness - From clients to artisans, everyone at Swiftie is treated fairly and given their due.</li>
                            <li>Feedback - We value direct and honest communication and welcome frank and helpful criticism.</li>
                        </ul>
                    </div>
                    <div className="relative flex md:justify-center sm:mt-20">
                        <div className="absolute w-44 sm:w-md right-0 sm:-top-20">
                            <img src={ARC_STROKES} alt="filled grid" className="object-cover w-full" />
                        </div>
                    </div>
                </div>
            )}

            {/* Contact Us */}
            {currentRoute === "contact" && (
                <div className="px-6 flex flex-col justify-center items-center md:px-20">
                <div className="w-full flex items-center justify-center mb-10">
                    <div className="w-full max-w-6xl">
                    <img src={CONTACT_US_IMAGE} alt="contact us image" className="object-cover w-full" />
                    </div>
                </div>
                <p className="purple-text-gradient text-xl mb-10 font-bold">Let's start a conversation</p>
                <div className="w-full flex justify-center items-center">
                    <form className="space-y-4 w-full max-w-2xl">
                    <div className="w-full space-y-4">
                        <div>
                            <Label htmlFor="firstname">First Name</Label>
                            <Input type="text" name="firstname" id="firstname" placeholder="John" className="mt-1" />
                        </div>
                        <div>
                            <Label htmlFor="lastname">Last Name</Label>
                            <Input type="text" name="lastname" id="lastname" placeholder="Okafor" className="mt-1" />
                        </div>
                        <div>
                            <Label htmlFor="email">E-mail address</Label>
                            <Input type="email" name="email" id="email" placeholder="johnokafor@email.com" className="mt-1" />
                        </div>
                        <div>
                            <Label htmlFor="country">Country</Label>
                            <Input type="text" name="country" id="country" placeholder="Nigeria" className="mt-1" />
                        </div>
                        <div>
                            <Label htmlFor="state">State</Label>
                            <Input type="text" name="state" id="state" placeholder="Abia" className="mt-1" />
                        </div>
                        <div>
                            <Label htmlFor="phone">Phone number</Label>
                            <Input type="phone" name="phone" id="phone" placeholder="08100088899" className="mt-1" />
                        </div>
                        <div>
                            <Label htmlFor="comment">Comments</Label>
                            <textarea name="comment" id="comment" rows={4} className="mt-1 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                        </div>
                    </div>
                    <div className="max-w-2xl">
                        <Button type="submit">Submit Comment</Button>
                    </div>
                    </form>
                </div>
                </div>
            )}

            {/* CTA Section */}
            <section className="py-10 md:py-14 mt-16 overflow-hidden relative purple-gradient flex flex-col items-center text-white">
                <div className="absolute w-12 sm:w-20 md:w-28 -left-1 top-0">
                    <img src={SWIRLE} alt="CTA swirle" className="w-full" />
                </div>
                <div className="flex flex-col gap-4 items-center justify-center px-6 text-center">
                    <p className="font-bold text-xl sm:text-2xl md:text-3xl">Want to schedule a service?</p>
                    <AppDownloadButton />
                </div>
            </section>

            {/* Nav Links */}
            <div className="border-y border-border mt-16 py-8">
                <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
                    {["home", "services", "join", "about", "contact"].map((route) => (
                    <p
                        key={route}
                        onClick={() => setRoute(route)}
                        className={`cursor-pointer font-semibold md:text-xl hover:text-primary px-2.5 ${
                        currentRoute === route ? "text-(--primary-orange)" : "text-foreground"
                        }`}
                    >
                        {route === "join" ? "Join Swiftie" : route.charAt(0).toUpperCase() + route.slice(1)}
                    </p>
                    ))}
                </div>
                </div>
            </div>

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

            <div>
                <Footer />
            </div>
        </div>
    );
}
