import { useState, type CSSProperties } from 'react';
import { Link } from '@inertiajs/react';
import {
    ArrowUpRight,
    Binoculars,
    Church,
    Footprints,
    Globe,
    Landmark,
    Waves,
    type LucideIcon,
} from 'lucide-react';
import { contentFrame, fontPrimary } from '@/config/theme';
import CoverImage from '@/components/ui/CoverImage';
import CardGridSkeleton from '@/components/ui/skeletons/CardGridSkeleton';
import {
    destinationFeaturedCards,
    featuredHeader,
    featuredTabIcons,
    featuredTabs,
} from '@/config/destination';
import { cn } from '@/lib/utils';
import SectionHeading from '@/components/ui/SectionHeading';

const TAB_ICONS: Record<string, LucideIcon> = {
    All: Globe,
    Trekking: Footprints,
    Safari: Binoculars,
    Spiritual: Church,
    Heritage: Landmark,
    Lakes: Waves,
};

const TAB_ICON_SIZE: Record<string, string> = {
    Spiritual: 'h-9 w-9',
    Lakes: 'size-featured-tab-icon',
};

function TabIcon({ tab }: { tab: string }) {
    const [ready, setReady] = useState(false);
    const [failed, setFailed] = useState(false);
    const src = featuredTabIcons[tab];
    const Icon = TAB_ICONS[tab] ?? Globe;
    const size = TAB_ICON_SIZE[tab] ?? 'h-7 w-7';

    return (
        <>
            {src && !failed && (
                <img
                    src={src}
                    alt=""
                    aria-hidden="true"
                    onLoad={() => setReady(true)}
                    onError={() => setFailed(true)}
                    className={cn(size, 'object-contain', !ready && 'hidden')}
                />
            )}
            {(!src || failed || !ready) && (
                <Icon className={cn(size, 'text-text-primary')} />
            )}
        </>
    );
}

export default function FeaturedGrid({
    loading = false,
}: {
    loading?: boolean;
}) {
    const [activeTab, setActiveTab] = useState<string>(
        featuredHeader.defaultTab,
    );
    const visibleCards =
        activeTab === 'All'
            ? destinationFeaturedCards
            : destinationFeaturedCards.filter(
                  (card) => card.category === activeTab,
              );

    if (loading) {
        return (
            <section
                className={cn(
                    contentFrame,
                    'flex flex-col gap-6 py-8 md:gap-8 md:py-12',
                )}
                aria-busy="true"
                aria-label="Loading featured destinations"
            >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div className="flex flex-col gap-2">
                        <div className="bg-bg-placeholder h-3 w-20 animate-pulse rounded" />
                        <div className="bg-bg-placeholder h-6 w-56 animate-pulse rounded" />
                    </div>
                    <div className="bg-bg-placeholder hidden h-4 w-64 animate-pulse rounded lg:block" />
                </div>
                <div className="bg-bg-placeholder h-10 w-full animate-pulse rounded md:h-16" />
                <CardGridSkeleton />
            </section>
        );
    }

    return (
        <section
            className={cn(
                contentFrame,
                'flex flex-col gap-6 py-8 md:gap-8 md:py-12',
            )}
        >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <SectionHeading
                    eyebrow={featuredHeader.eyebrow}
                    title={featuredHeader.title}
                    className="gap-2"
                    eyebrowClassName="text-xs-md text-text-primary tracking-wide hidden md:block md:text-md-lg"
                    titleClassName="text-lg-xl lg:text-journey lg:leading-journey"
                />
                <p
                    className={cn(
                        fontPrimary,
                        'text-md-lg text-text-primary hidden font-medium lg:block lg:max-w-xs',
                    )}
                >
                    {featuredHeader.side}
                </p>
            </div>

            <div className="no-scrollbar flex gap-5 overflow-x-auto md:hidden">
                {featuredTabs.map((tab) => {
                    const isActive = tab === activeTab;
                    return (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setActiveTab(tab)}
                            aria-pressed={isActive}
                            className="flex shrink-0 cursor-pointer flex-col items-center gap-1"
                        >
                            <span
                                className={cn(
                                    fontPrimary,
                                    'text-md-lg',
                                    isActive
                                        ? 'text-cta-accent font-medium'
                                        : 'text-text-primary font-medium',
                                )}
                            >
                                {tab}
                            </span>
                            <span
                                className={cn(
                                    'h-0.5 w-6 rounded-full',
                                    isActive
                                        ? 'bg-cta-accent'
                                        : 'bg-transparent',
                                )}
                            />
                        </button>
                    );
                })}
            </div>

            <div className="hidden md:block">
                <div className="bg-text-primary/20 h-px w-full" />
                <div className="grid grid-cols-6">
                    {featuredTabs.map((tab) => {
                        const isActive = tab === activeTab;
                        return (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => setActiveTab(tab)}
                                className="flex cursor-pointer flex-row items-center justify-center gap-2 py-3"
                            >
                                <TabIcon tab={tab} />
                                <span
                                    className={cn(
                                        fontPrimary,
                                        'text-md-lg text-text-primary',
                                        isActive
                                            ? 'font-semibold'
                                            : 'font-medium',
                                    )}
                                >
                                    {tab}
                                </span>
                            </button>
                        );
                    })}
                </div>
                <div className="grid grid-cols-6">
                    {featuredTabs.map((tab) =>
                        tab === activeTab ? (
                            <div key={tab} className="flex items-center">
                                <span className="bg-text-primary/20 h-px flex-1" />
                                <span className="bg-text-primary h-1 w-32 rounded-full" />
                                <span className="bg-text-primary/20 h-px flex-1" />
                            </div>
                        ) : (
                            <div key={tab} className="flex items-center">
                                <span className="bg-text-primary/20 h-px w-full" />
                            </div>
                        ),
                    )}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-12 md:gap-5">
                {visibleCards.length === 0 ? (
                    <p
                        className={cn(
                            fontPrimary,
                            'text-md-lg text-text-primary col-span-full py-8 text-center font-medium',
                        )}
                    >
                        {featuredHeader.empty}
                    </p>
                ) : (
                    visibleCards.map((card, i) => (
                        <div
                            key={`${card.src}-${i}`}
                            className={cn(
                                'relative aspect-square h-auto w-full md:[aspect-ratio:var(--card-ratio)]',
                                card.span,
                            )}
                            style={
                                { '--card-ratio': card.ratio } as CSSProperties
                            }
                        >
                            <Link
                                href={card.href}
                                aria-label={`Explore ${card.label}`}
                                className="block h-full w-full"
                            >
                                <CoverImage
                                    src={card.src}
                                    alt={card.label}
                                    className="rounded-card-sm"
                                />
                            </Link>
                            <div
                                aria-hidden="true"
                                className="rounded-card-sm absolute inset-0 bg-black/0"
                            />
                            <p
                                className={cn(
                                    fontPrimary,
                                    'text-xl-2xl absolute bottom-4 left-4 hidden leading-snug font-bold text-white drop-shadow-md md:block',
                                )}
                            >
                                {card.label}
                            </p>
                            <Link
                                href={card.href}
                                aria-label={`Explore ${card.label}`}
                                className="absolute -right-1 -bottom-1.5 flex h-10 w-12 items-center justify-center rounded-full bg-white md:-right-4 md:-bottom-4 md:h-16 md:w-16"
                            >
                                <span className="bg-text-primary md:bg-cta h-featured-arrow w-featured-arrow-w flex items-center justify-center rounded-full md:h-10 md:w-10">
                                    <ArrowUpRight className="h-3.5 w-3.5 text-white md:h-5 md:w-5" />
                                </span>
                            </Link>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}
