import { createFileRoute } from '@tanstack/react-router';
import { ARC_STROKES } from '#/lib/images';
import { MarketingShell } from '#/components/shared/marketing-shell';

export const Route = createFileRoute('/about')({ component: About })

function About() {
    return (
        <MarketingShell>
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
        </MarketingShell>
    );
}
