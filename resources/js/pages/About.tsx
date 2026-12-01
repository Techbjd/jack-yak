import AppLayout from '@/layouts/AppLayout';
import AboutHero from './components/about/AboutHero';
import Section from '@/components/ui/Section';
import DifferenceSection from './components/about/DifferenceSection';
import JourneyStory from './components/about/JourneyStory';
import NewsletterCta from './components/about/NewsletterCta';
import { pageSeo } from '@/config/seo';

export default function About() {
    return (
        <AppLayout seo={pageSeo.about} background="canvas">
            <Section width="full">
                <AboutHero />
            </Section>
            <Section width="full">
                <DifferenceSection />
            </Section>
            <Section width="full">
                <JourneyStory />
            </Section>
            <Section width="full">
                <NewsletterCta />
            </Section>
        </AppLayout>
    );
}
