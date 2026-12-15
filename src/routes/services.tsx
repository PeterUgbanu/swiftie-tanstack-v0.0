import { createFileRoute } from '@tanstack/react-router';
import {
    CLEANING_IMAGE, LAUNDRY_IMAGE, REPAIRS_IMAGE, PAINTING_IMAGE,
    PLUMBING_IMAGE, ELECTRICAL_IMAGE, SATELLITE_IMAGE
} from '#/lib/images';
import { MarketingShell } from '#/components/shared/marketing-shell';


interface ServiceTypeProp {
    title: string;
    contentTitle: string;
    content: string;
    image: string;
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

export const Route = createFileRoute('/services')({ component: Services })

function Services() {
    return (
        <MarketingShell>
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
        </MarketingShell>
    );
}