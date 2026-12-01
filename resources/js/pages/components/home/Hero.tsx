import Header from '@/components/ui/Header';
import CtaButton from '@/components/ui/CtaButton';
import CoverImage from '@/components/ui/CoverImage';
import { Plus } from 'lucide-react';
import { fontPrimary, ctaIconCircle, homeFrame } from '@/config/theme';
import { IMAGES } from '@/config/images';
import { homeHero } from '@/config/home';
import { quizFormCopy } from '@/config/quiz';
import { lazy, Suspense } from 'react';
import { cn } from '@/lib/utils';
import { useModalState } from '@/lib/useModalState';

// The quiz dialog is only fetched the first time it is opened, not on
// page load.
const QuizModal = lazy(() => import('../quiz/QuizModal'));

export default function Hero() {
    const [quizOpen, openQuiz, closeQuiz] = useModalState();
    return (
        <div className="group sm:bg-navy xl:min-h-home-hero-h relative flex w-full flex-col justify-between overflow-x-clip overflow-y-visible bg-white">
            {/* Hero Background */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <CoverImage
                    src={IMAGES.home.heroBg}
                    alt=""
                    eager
                    className="xl:-mt-dest-badge xl:h-auto xl:w-full xl:object-cover"
                    wrapperClassName="transition-transform duration-500 ease-out motion-safe:group-hover:scale-125"
                />
            </div>

            {/* Gradient Overlay */}
            <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
                <div className="from-navy-light to-navy-gradient sm:blur-hero-sm lg:blur-hero-lg absolute inset-0 bg-linear-to-r opacity-40 blur-2xl" />
            </div>

            {/* Secondary Hero Image */}
            <img
                src={IMAGES.home.heroSecondary}
                alt=""
                width={1440}
                height={738}
                fetchPriority="high"
                className="pointer-events-none absolute inset-x-0 top-full z-10 h-auto w-full -translate-y-1/2 object-contain object-bottom xl:top-[46.875vw] xl:-translate-y-47.5"
            />

            {/* Header */}
            <div className="relative z-30 w-full">
                <Header />
            </div>

            {/* Hero Content */}
            <div className="px-page-gutter xl:max-w-container xl:pt-home-hero-pt relative z-20 mx-auto flex w-full max-w-full flex-1 flex-col justify-center pt-12 pb-48 sm:pb-72 lg:pt-20 lg:pb-96 xl:justify-start xl:pb-0">
                <div
                    className={cn(
                        homeFrame,
                        'grid grid-cols-1 items-center gap-4 text-center sm:items-start sm:gap-6 sm:text-left md:gap-8 xl:gap-0',
                    )}
                >
                    {/* Heading */}
                    <h1
                        className={cn(
                            fontPrimary,
                            'md:text-3xl-4xl lg:text-hero text-xl-2xl font-extrabold sm:text-6xl',
                            'lg:leading-hero leading-tight',
                            'tracking-tight sm:text-white',
                            'xl:max-w-197.25',
                        )}
                    >
                        {homeHero.title}
                    </h1>

                    {/* Divider */}
                    <div className="my-1 hidden h-0 w-8 border-t-4 border-white sm:block sm:border-t-5 xl:my-3" />

                    {/* Description */}
                    <p
                        className={cn(
                            fontPrimary,
                            'max-w-content-md hidden sm:block',
                            'lg:text-xl-2xl text-lg font-bold md:text-xl',
                            'leading-snug text-white md:leading-relaxed',
                            'xl:leading-body-lg xl:max-w-134.5',
                        )}
                    >
                        {homeHero.body}
                    </p>

                    {/* CTA */}
                    <CtaButton
                        onClick={openQuiz}
                        ariaLabel={homeHero.ctaLabel}
                        className={cn(
                            'h-cta-pill-lg mt-2 w-fit px-2 py-2 sm:mt-4',
                            'bg-cta-accent sm:bg-cta',
                            'mx-auto flex shrink-0 items-center gap-3 sm:mx-0',
                            fontPrimary,
                            'sm:text-md-lg text-xs-sm leading-normal text-white',
                            'shadow-md transition-opacity hover:opacity-95',
                            'xl:mt-2.5 xl:w-52.25 xl:justify-between xl:px-3',
                        )}
                        icon={
                            <span className={ctaIconCircle}>
                                <Plus
                                    className="text-cta h-4 w-4"
                                    strokeWidth={3}
                                />
                            </span>
                        }
                    >
                        <span>{homeHero.cta}</span>
                    </CtaButton>
                </div>
            </div>
            <Suspense fallback={null}>
                {quizOpen && (
                    <QuizModal
                        open={quizOpen}
                        onClose={closeQuiz}
                        label={quizFormCopy.modalLabel}
                    />
                )}
            </Suspense>
        </div>
    );
}
