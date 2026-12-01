import { useAutoRotate } from '@/lib/useAutoRotate';
import HeroFrame, { HeroTitleSvg } from '@/components/ui/HeroFrame';
import CoverImage from '@/components/ui/CoverImage';
import {
    destinationHeroSlideIntervalMs,
    destinationHeroSlides,
    destinationHeroTagline,
} from '@/config/destination';
import { IMAGES } from '@/config/images';
import { aboutHeroTitle } from '@/config/theme';
import { cn } from '@/lib/utils';

export default function DestinationHero() {
    const [active] = useAutoRotate(
        destinationHeroSlides.length,
        destinationHeroSlideIntervalMs,
    );

    const current = destinationHeroSlides[active];

    return (
        <HeroFrame
            backdrop={
                <img
                    src={IMAGES.destination.hero.sun}
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    className="top-hero-deco absolute left-1/2 w-3/10 -translate-x-1/2 object-contain"
                />
            }
            liveText={current.name}
            fullBleed
            frameClassName="md:rounded-dest-card flex items-center justify-center lg:aspect-1464/958"
            tagline={destinationHeroTagline}
            taglineClassName="text-xs-md text-text-primary md:text-2xl-3xl mt-6 w-full max-w-2xl px-6 text-center leading-snug font-medium md:mt-8 md:px-0"
        >
            {destinationHeroSlides.map((slide, index) =>
                slide.titleOverlay ? (
                    <HeroTitleSvg
                        key={slide.name}
                        viewBox={slide.titleOverlay.viewBox}
                        x={slide.titleOverlay.x}
                        y={slide.titleOverlay.y}
                        fontSize={slide.titleOverlay.fontSize}
                        scaleX={slide.titleOverlay.scaleX}
                        title={slide.name}
                        active={index === active}
                        animate
                        // The baked artwork carries no text shadow.
                        shadowClass=""
                    />
                ) : null,
            )}
            {destinationHeroSlides.map((slide, index) => (
                <div
                    key={slide.name}
                    aria-hidden={index !== active}
                    className={cn(
                        'absolute inset-0 transition-opacity duration-700 ease-out',
                        index === active ? 'opacity-100' : 'opacity-0',
                    )}
                >
                    <CoverImage
                        src={slide.image}
                        alt={slide.name}
                        eager={index === 0}
                    />
                </div>
            ))}

            {!current.titleOverlay && (
                <p
                    className={cn(
                        aboutHeroTitle,
                        'top-destination-deco lg:top-destination-deco-lg absolute inset-x-0 px-6 text-center drop-shadow-md',
                    )}
                >
                    {current.name}
                </p>
            )}
        </HeroFrame>
    );
}
