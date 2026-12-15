import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, Shield, Star } from 'lucide-react';
import {
    APPLE_ICON, CROOKED_ARC, CURVED_UNDERLINER, EASE_TO_USE, GET_SERVICE_PROVIDER, 
    GOOGLE_PLAY_ICON, HERO_IMAGE, PAID_ON_SERVICE, YELLOW_DOT_GRID
} from '#/lib/images';
import { Button } from '#/components/ui/button';
import { MarketingShell } from '#/components/shared/marketing-shell';
import { ScrollUpButton } from '#/components/shared/scrollup-button';


interface FAQItemProp {
    question: string,
    answer: string;
    isOpen: boolean;
    setIsOpen: () => void;
}

interface WhySwiftieItemProp {
    placeTextLeft: boolean;
    image: string;
    textTitle: string;
    textContent: string;
    borderToUse: string;
}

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

function AppDownloadButton({appStore}: {appStore: "google" | "apple"}) {
    const storeName = appStore === "google" ? "Google Play" : "AppStore"
    const storeImage = appStore === "google" ? GOOGLE_PLAY_ICON : APPLE_ICON
    return (
        <div className="bg-(--playstore-button-bg) min-w-40 w-full max-w-60 flex items-center gap-4 p-2 sm:p-3 rounded-lg border-2 border-white">
            <div className="w-8 sm:w-10">
                <img src={storeImage} alt="play or app store icon" className="object-contain w-8 sm:w-10" />
            </div>
            <p className="text-xs sm:text-sm text-[#F8F7F7]">Get it on <br /><span className="font-semibold">{storeName}</span></p>
        </div>
    );
}


export const Route = createFileRoute('/')({ component: Home })

function Home() {
    const [openFirstFAQ, setOpenFirstFAQ] = useState(false);
    const [openSecondFAQ, setOpenSecondFAQ] = useState(false);
    const [openThirdFAQ, setOpenThirdFAQ] = useState(false);
    const [openFourthFAQ, setOpenFourthFAQ] = useState(false);


    return (
        <MarketingShell>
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
                <div className="xl:hidden mt-5">
                    <Button asChild>
                        <Link to="/login">Get Started</Link>
                    </Button>
                </div>
                <div className="mt-6 mb-4">
                    <p className="text-base sm:text-lg">
                        Download the Swiftie app <br className="hidden lg:block" />now to get started
                    </p>
                </div>
                <div className='flex gap-4'>
                    <AppDownloadButton appStore='google' />
                    <AppDownloadButton appStore='apple' />
                </div>
                </div>
                <div className="flex items-center justify-center w-full max-w-md md:max-w-lg">
                    <img src={HERO_IMAGE} alt="hero image" className="object-contain w-full h-auto" />
                </div>
            </section>

            <section className="px-6 py-12 md:py-16 bg-muted/30">
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-3 gap-8">
                        <div className="text-center">
                            <p className="text-3xl md:text-4xl font-bold orange-text-gradient">7+</p>
                            <p className="text-sm text-muted-foreground mt-2">Services</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl md:text-4xl font-bold purple-text-gradient">100%</p>
                            <p className="text-sm text-muted-foreground mt-2">Verified Artisans</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl md:text-4xl font-bold green-text-gradient">24/7</p>
                            <p className="text-sm text-muted-foreground mt-2">Support</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-2 mt-12 overflow-y-clip overflow-x-clip relative purple-gradient flex flex-col items-center text-white">
                <div className="absolute top-0 left-0">
                    <img src={YELLOW_DOT_GRID} alt="yellow dotted grid" />
                </div>
                <div className="relative mt-7 mb-9">
                <h2 className="font-bold text-3xl md:text-4xl">
                    Why Choose<span className="text-(--primary-orange)">&nbsp;Swiftie?</span>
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

            <section className="px-6 py-16 md:py-24">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            At <span className="purple-text-gradient">Swiftie</span>?
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            We make it easy to find trusted artisans for all your home service needs
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                                <Shield className="h-8 w-8 text-green-600 dark:text-green-400" />
                            </div>
                            <h3 className="text-xl font-semibold">KYC Verified Artisans</h3>
                            <p className="text-muted-foreground">All artisans are verified with government ID for your safety and peace of mind</p>
                        </div>

                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto rounded-full bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center">
                                <Star className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <h3 className="text-xl font-semibold">Reputation-Based Matching</h3>
                            <p className="text-muted-foreground">Top-rated artisans get matched first, ensuring you get quality service every time</p>
                        </div>

                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                                <Clock className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                            </div>
                            <h3 className="text-xl font-semibold">Quick Response Time</h3>
                            <p className="text-muted-foreground">Get matched with artisans within minutes of placing your request</p>
                        </div>
                    </div>
                </div>
            </section>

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
 
            <ScrollUpButton />
        </MarketingShell>
    );
}
