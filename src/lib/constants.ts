import { CLEANING_IMAGE, LAUNDRY_IMAGE, PAINTING_IMAGE, PLUMBING_IMAGE, REPAIRS_IMAGE, SATELLITE_IMAGE } from "./images";
import type { ServiceCategory, ServiceDefinition } from "./types";


export const SERVICES: ServiceDefinition[] = [
    {
        id: "cleaning",
        name: "Cleaning",
        description: "Home and office cleaning services",
        icon: CLEANING_IMAGE,
        parameters: [
            { id: "rooms", name: "rooms", label: "Number of rooms", type: "number", unit: "rooms", required: true },
            { id: "bathrooms", name: "bathrooms", label: "Number of bathrooms", type: "number", unit: "bathrooms", required: true },
            { id: "toilets", name: "toilets", label: "Number of toilets", type: "number", unit: "toilets", required: true },
            { id: "kitchen", name: "kitchen", label: "Kitchens to clean", type: "number", unit: "kitchens", required: false },
            { id: "livingRoom", name: "livingRoom", label: "Living rooms to clean", type: "number", unit: "living rooms", required: false },
            { id: "balcony", name: "balcony", label: "Balconies / terraces to clean", type: "number", unit: "balconies", required: false },
            { id: "garage", name: "garage", label: "Garages to clean", type: "number", unit: "garages", required: false },
            { id: "storeRoom", name: "storeRoom", label: "Store rooms to clean", type: "number", unit: "store rooms", required: false },
        ],
        addons: [
            { id: "windowCleaning", name: "windowCleaning", label: "Window cleaning", type: "boolean", required: false },
            { id: "deepCleaning", name: "deepCleaning", label: "Deep cleaning", type: "boolean", required: false },
            { id: "postConstruction", name: "postConstruction", label: "Post-construction", type: "boolean", required: false },
            { id: "moveInOut", name: "moveInOut", label: "Move-in / Move-out", type: "boolean", required: false },
            { id: "disinfection", name: "disinfection", label: "Disinfection", type: "boolean", required: false },
        ],
    },
    {
        id: "laundry",
        name: "Laundry",
        description: "Laundry and dry cleaning services",
        icon: LAUNDRY_IMAGE,
        parameters: [
            { id: "shirts", name: "shirts", label: "Shirts", type: "number", unit: "items", required: true },
            { id: "trousers", name: "trousers", label: "Trousers", type: "number", unit: "items", required: true },
            { id: "suits", name: "suits", label: "Suits", type: "number", unit: "items", required: false },
            { id: "dresses", name: "dresses", label: "Dresses", type: "number", unit: "items", required: false },
            { id: "bedsheets", name: "bedsheets", label: "Bedsheets", type: "number", unit: "items", required: false },
            { id: "curtains", name: "curtains", label: "Curtains", type: "number", unit: "items", required: false },
        ],
        addons: [
            { id: "serviceType", name: "serviceType", label: "Service type", type: "select", options: ["Wash only", "Wash & iron", "Dry clean", "Express"], required: true },
            { id: "ironingFolding", name: "ironingFolding", label: "Ironing & folding", type: "boolean", required: false },
            { id: "starching", name: "starching", label: "Starching", type: "boolean", required: false },
            { id: "stainRemoval", name: "stainRemoval", label: "Stain removal treatment", type: "boolean", required: false },
            { id: "delicateCare", name: "delicateCare", label: "Delicate fabric care", type: "boolean", required: false },
            { id: "beddingDuvets", name: "beddingDuvets", label: "Duvets & heavy bedding", type: "boolean", required: false },
            { id: "pickupDelivery", name: "pickupDelivery", label: "Pickup & delivery", type: "boolean", required: false },
            { id: "expressDelivery", name: "expressDelivery", label: "Same-day express delivery", type: "boolean", required: false },
        ],
    },
    {
        id: "repair",
        name: "Repairs",
        description: "AC installation, cleaning, and repair services",
        icon: REPAIRS_IMAGE,
        parameters: [
            { id: "units", name: "units", label: "Number of AC units", type: "number", unit: "units", required: true },
            { id: "type", name: "type", label: "AC type", type: "select", options: ["Split", "Window", "Standing"], required: true },
            { id: "serviceType", name: "serviceType", label: "Service type", type: "select", options: ["Cleaning", "Gas refill", "Repair"], required: true },
        ],
        addons: [
            { id: "outdoorAccess", name: "outdoorAccess", label: "Outdoor unit access", type: "boolean", required: false },
            { id: "extraPiping", name: "extraPiping", label: "Extra piping", type: "boolean", required: false },
        ],
    },
    {
        id: "painting",
        name: "Painting",
        description: "Interior and exterior painting services",
        icon: PAINTING_IMAGE,
        parameters: [
            { id: "rooms", name: "rooms", label: "Number of rooms", type: "number", unit: "rooms", required: true },
            { id: "type", name: "type", label: "Type", type: "select", options: ["Interior", "Exterior"], required: true },
            { id: "surface", name: "surface", label: "Surface type", type: "select", options: ["Wall", "Ceiling"], required: true },
        ],
        addons: [
            { id: "primer", name: "primer", label: "Primer", type: "boolean", required: false },
            { id: "wallpaperRemoval", name: "wallpaperRemoval", label: "Wallpaper removal", type: "boolean", required: false },
            { id: "crackRepairs", name: "crackRepairs", label: "Crack repairs", type: "boolean", required: false },
        ],
    },
    {
        id: "plumbing",
        name: "Plumbing",
        description: "Plumbing installation and repair services",
        icon: PLUMBING_IMAGE,
        parameters: [
            { id: "taps", name: "taps", label: "Number of taps", type: "number", unit: "taps", required: true },
            { id: "toilets", name: "toilets", label: "Toilets", type: "number", unit: "toilets", required: true },
            { id: "basins", name: "basins", label: "Basins", type: "number", unit: "basins", required: false },
            { id: "showers", name: "showers", label: "Showers", type: "number", unit: "showers", required: false },
        ],
        addons: [
            { id: "leakRepair", name: "leakRepair", label: "Leak repair", type: "boolean", required: false },
            { id: "pipeReplacement", name: "pipeReplacement", label: "Pipe replacement", type: "boolean", required: false },
            { id: "waterHeater", name: "waterHeater", label: "Water heater", type: "boolean", required: false },
        ],
    },
    {
        id: "electrical",
        name: "Electrical",
        description: "Electrical installation and repair services",
        icon: REPAIRS_IMAGE,
        parameters: [
            { id: "lightPoints", name: "lightPoints", label: "Light points", type: "number", unit: "points", required: true },
            { id: "switches", name: "switches", label: "Switches", type: "number", unit: "switches", required: true },
            { id: "sockets", name: "sockets", label: "Sockets", type: "number", unit: "sockets", required: true },
            { id: "fans", name: "fans", label: "Fans", type: "number", unit: "fans", required: false },
        ],
        addons: [
            { id: "faultDiagnosis", name: "faultDiagnosis", label: "Fault diagnosis", type: "boolean", required: false },
            { id: "rewiring", name: "rewiring", label: "Rewiring", type: "boolean", required: false },
        ],
    },
    {
        id: "satellite",
        name: "Satellite TV",
        description: "Satellite TV installation and maintenance",
        icon: SATELLITE_IMAGE,
        parameters: [
            { id: "units", name: "units", label: "Number of installations", type: "number", unit: "units", required: true },
            { id: "serviceType", name: "serviceType", label: "Service type", type: "select", options: ["Installation", "Maintenance", "Repair"], required: true },
        ],
        addons: [
            { id: "extraCable", name: "extraCable", label: "Extra cable", type: "boolean", required: false },
            { id: "dishRealignment", name: "dishRealignment", label: "Dish realignment", type: "boolean", required: false },
        ],
    },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = SERVICES.map((s) => s.id);
export const SERVICE_BY_ID: Record<ServiceCategory, ServiceDefinition> = SERVICES.reduce(
    (acc, service) => {
        acc[service.id] = service;
        return acc;
    }, {} as Record<ServiceCategory, ServiceDefinition>
);

export const NIGERIAN_STATES = [
    "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue",
    "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu",
    "FCT - Abuja", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina",
    "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo",
    "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

export const CURRENCY = "₦";

export const PROMOTIONS = [
    { 
        id: "PROMO-1", title: "30%", subtitle: "Today's Special!", description: "Get discount for every order, only valid for today",
        gradient: "bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600", linkTo: "/customer/requests/new?service=cleaning", image: CLEANING_IMAGE,
    },
    {
        id: "PROMO-2", title: "25%", subtitle: "Friday Special!", description: "Enjoy discounts on all orders above ₦20,000",
        gradient: "bg-gradient-to-br from-red-950 via-red-800 to-red-600", linkTo: "/customer/requests/new?service=laundry", image: LAUNDRY_IMAGE,
    },
    {
        id: "PROMO-3", title: "40%", subtitle: "New Promo", description: "Get discount for every order, only valid for today",
        gradient: "bg-gradient-to-br from-orange-950 via-orange-700 to-orange-500", linkTo: "/customer/requests/new?service=painting", image: PAINTING_IMAGE,
    },
    {
        id: "PROMO-4", title: "35%", subtitle: "Weekend Special!", description: "Get discount on weekend bookings — limited slots available",
        gradient: "bg-gradient-to-br from-green-950 via-green-700 to-green-500", linkTo: "/customer/requests/new?service=satellite", image: SATELLITE_IMAGE,
    },
];
