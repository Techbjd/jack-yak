import Hero from './components/home/Hero';
import NepalMap from './components/home/NepalMap';
import MapQuote from './components/home/MapQuote';
import AboutJackyak from './components/home/AboutJackyak';
import DiscoverNepal from './components/home/DiscoverNepal';
import TopDestinations from './components/home/TopDestination';
import Section from '@/components/ui/Section';
import AppLayout from '@/layouts/AppLayout';
import { IMAGES } from '@/config/images';
import { pageSeo } from '@/config/seo';

export default function Home() {
    return (
        <AppLayout seo={pageSeo.home}>
            <Section width="full">
                <Hero />
            </Section>
            <Section
                width="full"
                y="py-16 md:py-home-section lg:pt-[23.82vw] lg:pb-[18.82vw]"
                className="relative z-20 flex flex-col items-center gap-25 md:gap-20 lg:gap-14"
            >
                <NepalMap />
                <MapQuote />
            </Section>
            <Section width="full" className="relative z-10">
                <AboutJackyak />
            </Section>
            <Section
                width="full"
                y="lg:mt-[10.35vw]"
                className="relative z-10 hidden md:block"
            >
                <img
                    src={IMAGES.home.mountainDivider}
                    alt=""
                    width={1430}
                    height={258}
                    loading="lazy"
                    className="m-auto h-auto w-full object-cover"
                />
            </Section>
            <Section width="full" className="relative z-10">
                <DiscoverNepal />
            </Section>
            <Section width="full" className="relative z-10">
                <TopDestinations />
            </Section>
        </AppLayout>
    );
}
