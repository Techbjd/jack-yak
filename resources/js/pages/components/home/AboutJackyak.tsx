import {
    sectionPadding,
    headingSection,
    bodyText,
    imageRoundedLg,
    designCanvas,
    homeFrame,
} from '@/config/theme';
import { aboutJackyakInfoBlocks, aboutJackyakIntro } from '@/config/home';
import CoverImage from '@/components/ui/CoverImage';
import { cn } from '@/lib/utils';
import { IMAGES } from '@/config/images';
import HomeInfoBlock from './HomeInfoBlock';

const AboutJackyak = () => {
    return (
        <section
            className={cn('relative w-full overflow-hidden', sectionPadding)}
        >
            <div className={cn(designCanvas, 'bg-surface-warm sm:bg-white')}>
                <div
                    className={cn(
                        homeFrame,
                        'xl:gap-home-about-gap flex flex-col gap-16 md:gap-24 xl:pt-7',
                    )}
                >
                    <div className="xl:gap-home-about-cols flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:gap-16 md:text-left xl:grid xl:grid-cols-[575fr_590fr] xl:items-start">
                        <div className="max-w-content-md flex flex-1 flex-col gap-6 py-4 xl:max-w-none xl:gap-8 xl:pt-2 xl:pb-0">
                            <h2 className={headingSection}>
                                {aboutJackyakIntro.heading}
                            </h2>
                            <p className={bodyText}>{aboutJackyakIntro.body}</p>
                        </div>

                        <div className="hidden w-full flex-1 justify-end md:block">
                            <CoverImage
                                src={IMAGES.home.aboutJackyak}
                                alt=""
                                fill={false}
                                className="object-contain"
                                wrapperClassName={cn(
                                    'max-w-about-section mx-auto aspect-590/287 w-full md:mx-0 md:ml-auto',
                                    imageRoundedLg,
                                )}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-10 md:hidden">
                        <HomeInfoBlock
                            title={aboutJackyakInfoBlocks[0].title}
                            body={aboutJackyakInfoBlocks[0].body}
                            align="center"
                            titleClassName="text-xl-2xl md:text-3xl-4xl"
                        />

                        <div className="-mx-page-gutter px-page-gutter flex flex-col items-center gap-8 self-stretch bg-white py-8">
                            <CoverImage
                                src={IMAGES.home.aboutJackyak}
                                alt=""
                                fill={false}
                                className="object-contain"
                                wrapperClassName={cn(
                                    'max-w-about-image aspect-333/162 w-full',
                                    imageRoundedLg,
                                    'bg-white',
                                )}
                            />

                            <HomeInfoBlock
                                title={aboutJackyakInfoBlocks[1].title}
                                body={aboutJackyakInfoBlocks[1].body}
                                align="center"
                                titleClassName="text-xl-2xl md:text-3xl-4xl"
                            />
                        </div>
                    </div>

                    <div className="hidden md:grid md:grid-cols-2 md:gap-22">
                        {aboutJackyakInfoBlocks.map((block) => (
                            <HomeInfoBlock
                                key={block.title}
                                title={block.title}
                                body={block.body}
                                align="left"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutJackyak;
