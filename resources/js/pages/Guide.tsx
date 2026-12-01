import Header from '@/components/ui/Header';
import WhyExplore from './components/guide/WhyExplore';
import GuideTopDestinations from './components/guide/GuideTopDestinations';
import Section from '@/components/ui/Section';
import PlanTripSteps from './components/guide/PlanTripSteps';
import TravelStories from './components/guide/TravelStories';
import TrustStrip from './components/guide/TrustStrip';
import AppLayout from '@/layouts/AppLayout';
import { pageSeo } from '@/config/seo';

export default function Guide() {
    return (
        <AppLayout
            seo={pageSeo.guide}
            background="canvas"
            header={<Header tone="onLight" />}
        >
            <Section width="contained">
                <WhyExplore />
            </Section>
            <Section width="contained">
                <GuideTopDestinations />
            </Section>
            <Section width="contained">
                <PlanTripSteps />
            </Section>
            <Section width="contained">
                <TravelStories />
            </Section>
            <Section width="contained" className="hidden sm:block">
                <TrustStrip />
            </Section>
        </AppLayout>
    );
}
