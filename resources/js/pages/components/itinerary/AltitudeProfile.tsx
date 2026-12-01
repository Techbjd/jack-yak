import { Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import { itinCard } from '@/config/theme';
import { altitudeProfile, type AltitudeStop } from '@/config/itinerary';
import AltitudeChart from './AltitudeChart';
import SectionHeading from '@/components/ui/SectionHeading';
import useDesktop from './useDesktop';
import UnitToggle from './UnitToggle';
import { useAltitudeUnit } from './useAltitudeUnit';
import useElementSize from '@/hooks/useElementSize';

interface AltitudeProfileProps {
    title: string;
    stops?: AltitudeStop[];
}

export default function AltitudeProfile({
    title,
    stops,
}: AltitudeProfileProps) {
    const { unit, setUnit } = useAltitudeUnit();
    const chartSize = useElementSize<HTMLDivElement>();
    const chartRef = chartSize.ref;
    const isDesktop = useDesktop();

    const downloadSvg = (): void => {
        const node = chartRef.current?.querySelector('svg');
        if (!node) {
            return;
        }
        const url = URL.createObjectURL(
            new Blob([new XMLSerializer().serializeToString(node)], {
                type: 'image/svg+xml',
            }),
        );
        const a = document.createElement('a');
        a.href = url;
        a.download = altitudeProfile.downloadFile;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <section aria-label={title} className="flex w-full flex-col gap-2.5">
            <SectionHeading variant="rail" title={title} />
            <div
                className={cn(
                    itinCard,
                    'flex w-full flex-col gap-2 p-2.5 md:p-6',
                )}
            >
                <div className="flex w-full items-center gap-1.5">
                    <span className="font-inter text-xs-sm tracking-itinerary-label text-pale md:text-xs-md leading-5 font-semibold uppercase">
                        {altitudeProfile.altitudeIn}
                    </span>
                    <UnitToggle
                        unit={unit}
                        onChange={setUnit}
                        className="leading-itinerary-19"
                        options={[
                            { value: 'm', label: altitudeProfile.unitMeter },
                            { value: 'ft', label: altitudeProfile.unitFeet },
                        ]}
                    />
                    <button
                        type="button"
                        onClick={downloadSvg}
                        className="border-card-line h-featured-arrow ml-auto flex cursor-pointer items-center gap-1 rounded-full border bg-white px-2.5 md:h-9"
                    >
                        <Download
                            aria-hidden
                            className="text-ink size-4 md:size-5"
                        />
                        <span className="font-inter text-xs-sm leading-itinerary-19 text-ink md:text-xs-md font-medium uppercase underline underline-offset-2">
                            {altitudeProfile.download}
                        </span>
                    </button>
                </div>
                <div ref={chartRef} className="md:h-graph-h h-60 w-full">
                    <AltitudeChart
                        unit={unit}
                        stops={stops}
                        height={isDesktop ? 400 : 240}
                        plotWidth={
                            chartSize.size.width || (isDesktop ? 1080 : 342)
                        }
                    />
                </div>
            </div>
        </section>
    );
}
