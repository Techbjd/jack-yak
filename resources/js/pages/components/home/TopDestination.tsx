import { designCanvas, fontPrimary, homeFrame } from '@/config/theme';
import {
    homeTopDestinations,
    homeTopDestinationSizes,
    topDestinationsHeading,
} from '@/config/destination';
import CoverImage from '@/components/ui/CoverImage';
import ExploreCoverLink from '@/components/ui/ExploreCoverLink';
import { cn } from '@/lib/utils';

const TopDestinations = () => {
    return (
        <section className={cn('relative w-full', designCanvas)}>
            <div
                className={cn(
                    homeFrame,
                    'xl:gap-home-top-gap xl:pt-home-top-pt xl:pb-home-top-pb flex flex-col items-center gap-16 py-16 md:gap-24 md:py-24 xl:py-0',
                )}
            >
                <h2
                    className={cn(
                        fontPrimary,
                        'text-text-primary text-center font-bold',
                        'text-xl-2xl md:text-3xl-4xl xl:leading-display-tight leading-tight',
                        'max-w-dest-title',
                    )}
                >
                    {topDestinationsHeading}
                </h2>

                <div className="grid w-full grid-cols-3 gap-4 md:hidden">
                    {homeTopDestinations.map((dest) => (
                        <ExploreCoverLink
                            key={dest.name}
                            href={dest.href}
                            name={dest.name}
                            className="flex min-w-0 flex-col transition-transform duration-200 ease-out active:scale-98"
                        >
                            <CoverImage
                                src={dest.image}
                                alt=""
                                fill={false}
                                wrapperClassName="rounded-t-card bg-bg-placeholder aspect-117/97 h-auto w-full"
                            />
                            <div className="rounded-b-card shadow-card min-h-dest-card-mobile flex h-auto w-full flex-col items-center justify-center bg-white px-1 py-1.5">
                                <span
                                    className={cn(
                                        fontPrimary,
                                        'text-ink break-word w-full text-center font-bold',
                                        'text-xs-sm leading-tight tracking-wide',
                                    )}
                                >
                                    {dest.name}
                                </span>
                                <span
                                    className={cn(
                                        fontPrimary,
                                        'text-ink text-2xs break-word w-full text-center font-semibold',
                                        'leading-tight tracking-wide',
                                    )}
                                >
                                    {dest.subtitle}
                                </span>
                            </div>
                        </ExploreCoverLink>
                    ))}
                </div>

                <div className="md:max-w-dest-section xl:max-w-dest-grid hidden md:mx-auto md:grid md:w-full md:grid-cols-[9fr_10fr_9fr] md:items-start md:gap-6 xl:grid-cols-[258fr_284fr_258fr] xl:gap-5.75">
                    {homeTopDestinations.map((dest) => {
                        const dims = homeTopDestinationSizes[dest.variant];
                        return (
                            <div
                                key={dest.name}
                                className={cn(
                                    'rounded-image group relative overflow-hidden',
                                    dest.variant === 'sm' && 'xl:mt-3',
                                )}
                                style={{
                                    aspectRatio: `${dims.width} / ${dims.height}`,
                                }}
                            >
                                <div aria-hidden className="absolute inset-0">
                                    <CoverImage
                                        src={dest.image}
                                        alt=""
                                        wrapperClassName="transition-transform duration-500 ease-out motion-safe:group-hover:scale-150"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/0 to-black/10" />

                                <span
                                    className={cn(
                                        fontPrimary,
                                        'absolute right-0 left-0 text-center font-medium text-white',
                                        'text-xl-2xl leading-card-overlay top-6',
                                    )}
                                >
                                    {dest.name}
                                </span>
                                <ExploreCoverLink
                                    href={dest.href}
                                    name={dest.name}
                                    className="absolute inset-0"
                                />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TopDestinations;
