import type { ViewAllDestination } from '@/config/destination';
import DestinationCard from './DestinationCard';

interface DestinationGridProps {
    destinations: ViewAllDestination[];
}

export default function DestinationGrid({
    destinations,
}: DestinationGridProps) {
    return (
        <div className="max-w-viewall md:gap-x-viewall-gap md:gap-y-viewall-row mx-auto grid w-full grid-cols-3 gap-x-2 gap-y-4">
            {destinations.map((destination) => (
                <DestinationCard
                    key={destination.name}
                    destination={destination}
                />
            ))}
        </div>
    );
}
