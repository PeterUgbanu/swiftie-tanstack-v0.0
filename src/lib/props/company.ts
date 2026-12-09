
export interface FAQItemProp {
    question: string,
    answer: string;
    isOpen: boolean;
    setIsOpen: () => void;
}

export interface ServiceTypeProp {
    title: string;
    contentTitle: string;
    content: string;
    image: string;
}

export interface WhySwiftieItemProp {
    placeTextLeft: boolean;
    image: string;
    textTitle: string;
    textContent: string;
    borderToUse: string;
}

export interface SwiftieServiceComponentProp {
    userType: "artisan" | "user";
    textContent: string;
    buttonText: string;
    image: string;
    textToRight?: boolean;
}

export interface CompanyNavItem {
    to: string
    label: string
    exact?: boolean
    onClick?: () => void
}
