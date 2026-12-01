import { IMAGES } from './images';
import { siteRoutes } from './site';

export const viewAllPageHref = siteRoutes.viewAll;

export const itineraryPageHref = siteRoutes.itinerary;

/** Cards per page on the view-all grid. */
export const viewAllPageSize = 12;

export const destinationHeroTagline =
    "Nepal is a land of extraordinary diversity where the Himalayas, ancient heritage, vibrant cultures, and abundant wildlife come together. From the world's highest peaks to lush subtropical jungles, Nepal offers unforgettable experiences for every traveler.";

export const immersiveExperiences = {
    heading: 'IMMERSIVE EXPERIENCES',
    body: 'Explore Nepal through cinematic destination stories, travel guides, local insights, trekking routes, and hidden gems designed to inspire your next adventure.',
};

export const journeyNepalCopy = {
    eyebrow: 'DISCOVER NEPAL',
    titleLead: 'Journey Beyond',
    titleAccent: 'Peaks',
    body: "JackYak is your gateway to Nepal's breathtaking landscapes, timeless traditions, and unforgettable adventures.",
    meetHeading: 'Meet the Yak',
    meetBody:
        "For centuries, the Himalayan yak has been a symbol of strength, resilience, and exploration. Inspired by this remarkable companion of the mountains, JackYak invites you to journey through Nepal's most extraordinary landscapes and cultures.",
    mascotAlt: 'JackYak mascot',
} as const;

export const immersivePlanCopy = {
    cta: 'Start Planning',
    imageAltMobile: 'Swayambhu Stupa at dusk',
    imageAltDesktop: 'Boudhanath Stupa panorama',
} as const;

export const popularHeader = {
    eyebrow: 'POPULAR DESTINATIONS',
    link: 'VIEW ALL',
    question: 'Where will you go?',
} as const;

export const viewAllHeaderCopy = {
    back: 'Back',
    title: 'Top Destinations',
} as const;

export const featuredHeader = {
    eyebrow: 'Discover',
    title: 'Featured Destinations',
    side: "Discover the country's most remarkable destinations.",
    /** Tab selected on first paint (mobile + desktop stay in sync). */
    defaultTab: 'Safari',
    /** Shown when the active tab has no cards yet. */
    empty: 'More destinations for this category are on the way.',
} as const;

export interface DestinationCard {
    name: string;
    province: string;
    image: string;
    href: string;
    mobileOnly?: boolean;
}

/**
 * Canonical destination facts, one record per destination-card subject —
 * the ten Nepali destinations plus the view-all-only photo views / on-site
 * experiences (stupa panorama, Everest prayer flags, Chitwan safaris).
 * Every section below picks records from here and adds only its own
 * presentation data (image, variant, layout), so names, provinces, taglines
 * and durations stay in sync across pages.
 */
interface Destination {
    name: string;
    tagline: string;
    province: string;
    days: string;
}

const destinationRecords = {
    everest: {
        name: 'Mount Everest',
        tagline: 'Highest Peak',
        province: 'Koshi Province',
        days: '12–16 Days',
    },
    langtang: {
        name: 'Langtang Valley',
        tagline: 'Glacier Valley',
        province: 'Bagmati Province',
        days: '7–10 Days',
    },
    pokhara: {
        name: 'Pokhara',
        tagline: 'Lake City',
        province: 'Gandaki Province',
        days: '3–5 Days',
    },
    mardi: {
        name: 'Mardi Himal',
        tagline: 'Ridge Trek',
        province: 'Gandaki Province',
        days: '5–7 Days',
    },
    mustang: {
        name: 'Upper Mustang',
        tagline: 'Forbidden Kingdom',
        province: 'Gandaki Province',
        days: '10–14 Days',
    },
    chitwan: {
        name: 'Chitwan',
        tagline: 'Wildlife Safari',
        province: 'Terai Region',
        days: '2–3 Days',
    },
    kathmandu: {
        name: 'Kathmandu',
        tagline: 'Heritage Sites',
        province: 'Bagmati Province',
        days: '2–3 Days',
    },
    swayambhu: {
        name: 'Swayambhu Stupa',
        tagline: 'Heritage Site',
        province: 'Bagmati Province',
        days: '1–2 Days',
    },
    stupaPanorama: {
        name: 'Stupa Panorama',
        tagline: 'Mountain Views',
        province: 'Bagmati Province',
        days: '1–2 Days',
    },
    elephantSafari: {
        name: 'Elephant Safari',
        tagline: 'Jungle Safari',
        province: 'Terai Region',
        days: '1–2 Days',
    },
    jeepSafari: {
        name: 'Jeep Safari',
        tagline: 'Jungle Safari',
        province: 'Terai Region',
        days: '1–2 Days',
    },
    canoeSafari: {
        name: 'Canoe Safari',
        tagline: 'River Safari',
        province: 'Terai Region',
        days: '1–2 Days',
    },
    tilicho: {
        name: 'Tilicho Lake',
        tagline: 'Highest Lake',
        province: 'Gandaki Province',
        days: '8–12 Days',
    },
    everestFlags: {
        name: 'Everest Flags',
        tagline: 'Prayer Flags',
        province: 'Koshi Province',
        days: '12–16 Days',
    },
    gokyo: {
        name: 'Gokyo Lakes',
        tagline: 'Turquoise Lakes',
        province: 'Koshi Province',
        days: '10–13 Days',
    },
} satisfies Record<string, Destination>;

/** Popular strip card: name + province only, plus an optional mobile flag. */
function popularCard(
    record: Destination,
    image: string,
    extra?: Pick<DestinationCard, 'mobileOnly'>,
): DestinationCard {
    return {
        name: record.name,
        province: record.province,
        image,
        href: itineraryPageHref,
        ...extra,
    };
}

export const popularDestinations: DestinationCard[] = [
    popularCard(destinationRecords.everest, IMAGES.destination.mountEverest),
    popularCard(
        destinationRecords.langtang,
        IMAGES.destination.langtangMountain,
    ),
    popularCard(destinationRecords.pokhara, IMAGES.destination.pokharaLake),
    popularCard(destinationRecords.mardi, IMAGES.destination.mardiHimal),
    popularCard(destinationRecords.mustang, IMAGES.destination.upperMustang),
    popularCard(destinationRecords.chitwan, IMAGES.destination.chitwanRhino, {
        mobileOnly: true,
    }),
    popularCard(
        destinationRecords.kathmandu,
        IMAGES.destination.kathmanduTemple,
        { mobileOnly: true },
    ),
];

export const featuredTabs: string[] = [
    'All',
    'Trekking',
    'Safari',
    'Spiritual',
    'Heritage',
    'Lakes',
];

export const featuredTabIcons: Record<string, string> = {
    All: IMAGES.destination.icons.all,
    Trekking: IMAGES.destination.icons.trekking,
    Safari: IMAGES.destination.icons.safari,
    Spiritual: IMAGES.destination.icons.spiritual,
    Heritage: IMAGES.destination.icons.heritage,
    Lakes: IMAGES.destination.icons.lakes,
};

export interface FeaturedCard {
    src: string;
    label: string;
    ratio: string;
    span: string;
    href: string;
    /** Must match one of `featuredTabs` (other than 'All'). */
    category: string;
}

export interface ViewAllDestination {
    name: string;
    tagline: string;
    province: string;
    days: string;
    image: string;
    href: string;
}

/** View-all grid card: canonical facts + the grid's own image. */
function viewAllCard(record: Destination, image: string): ViewAllDestination {
    return {
        name: record.name,
        tagline: record.tagline,
        province: record.province,
        days: record.days,
        image,
        href: itineraryPageHref,
    };
}

export const viewAllDestinations: ViewAllDestination[] = [
    viewAllCard(destinationRecords.everest, IMAGES.viewAll.mounteverestFirst),
    viewAllCard(
        destinationRecords.swayambhu,
        IMAGES.destination.swayambhuStupa,
    ),
    viewAllCard(destinationRecords.pokhara, IMAGES.viewAll.pokharaFirst),
    viewAllCard(destinationRecords.langtang, IMAGES.viewAll.langtangValley),
    viewAllCard(destinationRecords.mardi, IMAGES.viewAll.mardiHimal),
    viewAllCard(destinationRecords.mustang, IMAGES.viewAll.upperMustang),
    viewAllCard(destinationRecords.chitwan, IMAGES.viewAll.chitwanSafari),
    viewAllCard(
        destinationRecords.kathmandu,
        IMAGES.destination.kathmanduTemple,
    ),
    viewAllCard(destinationRecords.stupaPanorama, IMAGES.viewAll.stupaPanorama),
    viewAllCard(
        destinationRecords.elephantSafari,
        IMAGES.viewAll.elephantSafari,
    ),
    viewAllCard(
        destinationRecords.jeepSafari,
        IMAGES.destination.featured.jeepSafari,
    ),
    viewAllCard(destinationRecords.canoeSafari, IMAGES.viewAll.canoeSafari),
    viewAllCard(destinationRecords.tilicho, IMAGES.featured.tilichoLake),
    viewAllCard(destinationRecords.everestFlags, IMAGES.viewAll.everestFlags),
    viewAllCard(destinationRecords.gokyo, IMAGES.featured.gokyoLake),
];
export const destinationFeaturedCards: FeaturedCard[] = [
    {
        src: IMAGES.destination.featured.elephantSafari,
        label: 'Elephant Safari',
        ratio: '292 / 350',
        span: 'md:col-span-3',
        href: itineraryPageHref,
        category: 'Safari',
    },
    {
        src: IMAGES.destination.featured.jeepSafari,
        label: 'Jeep Safari',
        ratio: '606 / 351',
        span: 'md:col-span-6',
        href: itineraryPageHref,
        category: 'Safari',
    },
    {
        src: IMAGES.destination.featured.canoeSafari,
        label: 'Canoe Safari',
        ratio: '292 / 350',
        span: 'md:col-span-3',
        href: itineraryPageHref,
        category: 'Safari',
    },
    {
        src: IMAGES.destination.featured.birdWatchingSafari,
        label: 'Bird Watching Safari',
        ratio: '506 / 351',
        span: 'md:col-span-5',
        href: itineraryPageHref,
        category: 'Safari',
    },
    {
        src: IMAGES.destination.featured.crocodileWatching,
        label: 'Crocodile Watching',
        ratio: '394 / 349',
        span: 'md:col-span-4',
        href: itineraryPageHref,
        category: 'Safari',
    },
    {
        src: IMAGES.destination.featured.tigerWatching,
        label: 'Tiger Tracking',
        ratio: '292 / 350',
        span: 'md:col-span-3',
        href: itineraryPageHref,
        category: 'Safari',
    },
];

export interface GuideTopDestination {
    name: string;
    subtitle: string;
    province: string;
    duration: string;
    image: string;
    href: string;
}

/** Guide card: maps canonical facts to the view-model field names. */
function guideCard(record: Destination, image: string): GuideTopDestination {
    return {
        name: record.name,
        subtitle: record.tagline,
        province: record.province,
        duration: record.days,
        image,
        href: itineraryPageHref,
    };
}

export const guideTopDestinations: GuideTopDestination[] = [
    guideCard(destinationRecords.everest, IMAGES.guide.everest),
    guideCard(destinationRecords.pokhara, IMAGES.guide.pokhara),
    guideCard(destinationRecords.chitwan, IMAGES.guide.chitwan),
];

export interface HomeTopDestination {
    name: string;
    subtitle: string;
    image: string;
    href: string;
    variant: 'sm' | 'lg';
}

/** Design card sizes (px) for the home Top Destinations grid variants. */
export const homeTopDestinationSizes: Record<
    HomeTopDestination['variant'],
    { width: number; height: number }
> = {
    sm: { width: 258, height: 391 },
    lg: { width: 284, height: 424 },
};

export const homeTopDestinations: HomeTopDestination[] = [
    {
        name: 'Tilicho Lake',
        subtitle: 'Scenic Lake',
        image: IMAGES.featured.tilichoLake,
        href: itineraryPageHref,
        variant: 'sm',
    },
    {
        name: 'Mount Everest',
        subtitle: 'Highest Peak',
        image: IMAGES.featured.everestPrayerFlags,
        href: itineraryPageHref,
        variant: 'lg',
    },
    {
        name: 'Gokyo Lake',
        subtitle: 'Sacred Lake',
        image: IMAGES.featured.gokyoLake,
        href: itineraryPageHref,
        variant: 'sm',
    },
];

export const topDestinationsHeading = "Explore Nepal's Top Destinations";

export const journeyImageAlt = 'Journey Nepal';

export interface DestinationHeroSlide {
    name: string;
    image: string;
    /**
     * Exact overlay geometry that covers a title baked into the source
     * image (measured in source-image pixels). Rendered as an SVG overlay
     * with `preserveAspectRatio="slice"`, so it tracks the image
     * pixel-perfectly on any screen, like the image itself.
     */
    titleOverlay?: {
        viewBox: string;
        /** Baseline anchor: center-x + alphabetic baseline in viewBox units. */
        x: number;
        y: number;
        fontSize: number;
        /** Horizontal squeeze applied about x so advance width fits. */
        scaleX: number;
    };
}

/** Time each destination hero slide stays on screen before rotating. */
export const destinationHeroSlideIntervalMs = 5000;

export const destinationHeroSlides: DestinationHeroSlide[] = [
    {
        name: 'Ama Dablam',
        image: IMAGES.destination.hero.amaDablam,
        // Pixel-measured from hero/ama_dablam.png (2928x1916): title sits
        // in the transparent sky, baseline y 704, color text_primary. Same EB
        // Garamond overlay technique as before, scaled from the original
        // 1440x958 panorama geometry (x2.033).
        titleOverlay: {
            viewBox: '0 0 2928 1916',
            x: 1470,
            y: 704,
            fontSize: 514,
            scaleX: 0.9851,
        },
    },
    {
        name: 'Chitwan',
        image: IMAGES.destination.hero.chitwan,
        // Pixel-measured from hero/chitwan.png (2880x1940): jungle top
        // starts ~row 464; baseline sits just below the sky line so the
        // title bottom tucks slightly behind the trees.
        titleOverlay: {
            viewBox: '0 0 2880 1940',
            x: 1440,
            y: 650,
            fontSize: 514,
            scaleX: 1,
        },
    },
    {
        name: 'Pokhara',
        image: IMAGES.destination.hero.pokhara,
        // Pixel-measured from hero/pokhara.png (2880x1940): mountain tops
        // start ~row 742, title seated in the sky zone like Ama Dablam.
        titleOverlay: {
            viewBox: '0 0 2880 1940',
            x: 1440,
            y: 730,
            fontSize: 514,
            scaleX: 1,
        },
    },
];
