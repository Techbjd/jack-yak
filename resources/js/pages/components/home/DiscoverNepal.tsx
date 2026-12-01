import { cn } from '@/lib/utils';
import { useModalState } from '@/lib/useModalState';
import { IMAGES } from '@/config/images';
import { discoverNepalCopy } from '@/config/home';
import {
    bodyTextSmall,
    ctaMobile,
    designCanvas,
    fontPrimary,
    headingSubsection,
    imagePlaceholder,
    imageRoundedXl,
    sectionPadding,
} from '@/config/theme';
import CtaButton from '@/components/ui/CtaButton';
import { lazy, Suspense } from 'react';
import { quizFormCopy } from '@/config/quiz';

// The quiz dialog is only fetched the first time it is opened, not on
// page load.
const QuizModal = lazy(() => import('../quiz/QuizModal'));

const DiscoverNepal = () => {
    const [quizOpen, openQuiz, closeQuiz] = useModalState();
    return (
        <section
            className={cn(
                'max-md:bg-surface-warm relative w-full overflow-hidden max-md:py-10',
                sectionPadding,
                designCanvas,
                'xl:pt-home-discover-top',
            )}
        >
            <div className="bg-surface-warm max-w-container xl:max-w-viewall mx-auto flex w-full flex-col items-center gap-5 md:flex-row md:gap-16 md:bg-transparent xl:mx-0 xl:mr-auto xl:grid xl:grid-cols-[605fr_605fr] xl:items-start xl:gap-7">
                <div className="order-2 w-full md:hidden">
                    <img
                        src={IMAGES.home.discoverNepal2}
                        alt={discoverNepalCopy.imageAltSecondary}
                        loading="lazy"
                        className={cn(
                            imageRoundedXl,
                            'aspect-3/2 w-full object-cover',
                        )}
                    />
                </div>

                <div className="md:max-w-content-lg xl:pt-discover-copy-top contents md:flex md:flex-1 md:flex-col md:items-start md:gap-6 md:text-left xl:flex xl:flex-none xl:gap-0">
                    <h2
                        className={cn(
                            headingSubsection,
                            'max-md:text-xl-2xl order-1 text-center max-md:leading-normal md:order-1 md:text-left',
                        )}
                    >
                        {discoverNepalCopy.heading}
                    </h2>
                    <p
                        className={cn(
                            bodyTextSmall,
                            'md:text-xl-2xl order-3 text-center md:order-2 md:text-left',
                            'xl:mt-discover-desc-top xl:leading-body-lg',
                        )}
                    >
                        {discoverNepalCopy.body}
                    </p>

                    <CtaButton
                        onClick={openQuiz}
                        className={cn(
                            ctaMobile,
                            'order-4 transition-opacity hover:opacity-90 md:hidden',
                        )}
                    >
                        <span className="px-2">{discoverNepalCopy.cta}</span>
                    </CtaButton>

                    <CtaButton
                        onClick={openQuiz}
                        className={cn(
                            fontPrimary,
                            'bg-cta text-md-lg h-cta-pill-lg hidden w-52 items-center justify-center rounded-full font-bold text-white transition-opacity hover:opacity-90 md:order-3 md:mt-5 md:flex',
                            'xl:mt-discover-cta-top xl:w-52.25',
                        )}
                    >
                        {discoverNepalCopy.cta}
                    </CtaButton>
                </div>

                <div className="hidden w-full min-w-0 flex-1 items-start justify-center gap-5 md:flex lg:justify-end xl:grid xl:grid-cols-[257fr_328fr] xl:justify-normal">
                    <img
                        src={IMAGES.home.discoverNepal1}
                        alt={discoverNepalCopy.imageAltMain}
                        loading="lazy"
                        className={cn(
                            imagePlaceholder,
                            'mt-cta-button-mt w-cta-copy aspect-257/387 min-w-0 object-cover xl:w-auto',
                        )}
                    />

                    <img
                        src={IMAGES.home.discoverNepal2}
                        alt={discoverNepalCopy.imageAltSecondary}
                        loading="lazy"
                        className={cn(
                            imagePlaceholder,
                            'w-cta-card aspect-257/387 min-w-0 object-cover xl:aspect-328/494 xl:w-auto',
                        )}
                    />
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
        </section>
    );
};

export default DiscoverNepal;
