import AppLayout from '@/layouts/AppLayout';
import Header from '@/components/ui/Header';
import ErrorBoundary from '@/components/error/ErrorBoundary';
import Section from '@/components/ui/Section';
import ItineraryGallery from './components/itinerary/ItineraryGallery';
import GalleryFilterPills from './components/itinerary/GalleryFilterPills';
import TrekAbout from './components/itinerary/TrekAbout';
import BookingCard from './components/itinerary/BookingCard';
import ItineraryDayList from './components/itinerary/ItineraryDayList';
import TrekCtaBanner from './components/itinerary/TrekCtaBanner';
import AltitudeProfile from './components/itinerary/AltitudeProfile';
import WeatherCard from './components/itinerary/WeatherCard';
import ReviewCard from './components/itinerary/ReviewCard';
import { altitudeTitle } from '@/config/itinerary';
import { pageSeo } from '@/config/seo';

export default function Itinerary() {
    return (
        <AppLayout
            seo={pageSeo.itinerary}
            background="canvas"
            header={<Header tone="onLight" />}
        >
            <Section width="full" y="mt-4 md:mt-8">
                <ErrorBoundary message="Gallery failed to load.">
                    <ItineraryGallery />
                </ErrorBoundary>
            </Section>
            <Section
                width="contained"
                y="pb-10 md:pb-16"
                className="bg-canvas font-manrope flex flex-col"
            >
                <Section width="full" y="mt-2.5 md:mt-5">
                    <ErrorBoundary message="Filters failed to load.">
                        <GalleryFilterPills />
                    </ErrorBoundary>
                </Section>
                <Section
                    width="full"
                    y="mt-itin-section md:mt-10"
                    className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_clamp(360px,29.5vw,425px)] xl:items-start xl:gap-6"
                >
                    <ErrorBoundary message="Trek details failed to load.">
                        <TrekAbout />
                    </ErrorBoundary>
                    <div
                        id="booking"
                        className="w-full scroll-mt-4 xl:sticky xl:top-6"
                    >
                        <ErrorBoundary message="Booking failed to load.">
                            <BookingCard />
                        </ErrorBoundary>
                    </div>
                </Section>
                <Section width="full" y="mt-itin-block md:mt-12">
                    <ErrorBoundary message="Itinerary failed to load.">
                        <ItineraryDayList />
                    </ErrorBoundary>
                </Section>
                <Section width="full" y="mt-6 md:mt-10">
                    <ErrorBoundary message="Banner failed to load.">
                        <TrekCtaBanner />
                    </ErrorBoundary>
                </Section>
                <Section
                    width="full"
                    y="mt-6 md:mt-10"
                    className="grid grid-cols-1 gap-6 xl:grid-cols-2 xl:gap-x-[8%]"
                >
                    <div className="w-full">
                        <ErrorBoundary message="Altitude chart failed to load.">
                            <AltitudeProfile title={altitudeTitle} />
                        </ErrorBoundary>
                    </div>
                    <div className="w-full">
                        <ErrorBoundary message="Weather failed to load.">
                            <WeatherCard />
                        </ErrorBoundary>
                    </div>
                </Section>
                <Section width="full" y="mt-6 md:mt-10">
                    <ErrorBoundary message="Reviews failed to load.">
                        <ReviewCard />
                    </ErrorBoundary>
                </Section>
            </Section>
        </AppLayout>
    );
}
