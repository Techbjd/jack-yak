import DestinationHero from './components/destination/DestinationHero';
import JourneyNepal from './components/destination/JourneyNepal';
import PopularDestinations from './components/destination/PopularDestinations';
import ImmersivePlan from './components/destination/ImmersivePlan';
import FeaturedGrid from './components/destination/FeaturedGrid';
import Section from '@/components/ui/Section';
import DiscoverNepal from './components/home/DiscoverNepal';
import AppLayout from '@/layouts/AppLayout';
import { pageSeo } from '@/config/seo';

export default function Destination() {
    return (
        <AppLayout seo={pageSeo.destinations}>
            <Section width="full">
                <DestinationHero />
            </Section>
            <Section width="full">
                <JourneyNepal />
            </Section>
            <Section width="full">
                <PopularDestinations />
            </Section>
            <Section width="full">
                <ImmersivePlan />
            </Section>
            <Section width="full">
                <FeaturedGrid />
            </Section>
            <Section width="full">
                <DiscoverNepal />
            </Section>
        </AppLayout>
    );
}
