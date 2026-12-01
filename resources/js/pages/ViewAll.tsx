import { useState } from 'react';
import { router } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { viewAllDestinations, viewAllPageSize } from '@/config/destination';
import { pageSeo } from '@/config/seo';
import { viewAllFrame } from '@/config/theme';
import Section from '@/components/ui/Section';
import { viewAll } from '@/routes';
import Header from '@/components/ui/Header';
import ViewAllHeader from './components/view-all/ViewAllHeader';
import DestinationGrid from './components/view-all/DestinationGrid';
import Pagination from './components/view-all/Pagination';

function readPageFromUrl(totalPages: number): number {
    if (typeof window === 'undefined') {
        return 1;
    }
    const raw = new URLSearchParams(window.location.search).get('page');
    const parsed = raw === null ? 1 : parseInt(raw, 10);
    if (Number.isNaN(parsed)) {
        return 1;
    }
    return Math.min(totalPages, Math.max(1, parsed));
}

/** `bagmati` → `bagmati`, `Sudur Pashchim` → `sudur-pashchim`. */
function normalizeProvince(value: string): string {
    return value.trim().toLowerCase().replace(/\s+/g, '-');
}

export default function ViewAll() {
    const provinceFilter =
        typeof window === 'undefined'
            ? ''
            : (new URLSearchParams(window.location.search).get('province') ??
              '');
    const filteredDestinations = provinceFilter
        ? viewAllDestinations.filter((destination) =>
              normalizeProvince(destination.province).startsWith(
                  normalizeProvince(provinceFilter),
              ),
          )
        : viewAllDestinations;
    const totalPages = Math.max(
        1,
        Math.ceil(filteredDestinations.length / viewAllPageSize),
    );
    const [page, setPage] = useState(() => readPageFromUrl(totalPages));
    const visibleDestinations = filteredDestinations.slice(
        (page - 1) * viewAllPageSize,
        page * viewAllPageSize,
    );

    const handlePageChange = (next: number) => {
        const clamped = Math.min(totalPages, Math.max(1, next));
        if (clamped === page) {
            return;
        }
        setPage(clamped);
        const query: Record<string, string> = {};
        if (typeof window !== 'undefined') {
            new URLSearchParams(window.location.search).forEach(
                (value, key) => {
                    if (key !== 'page') {
                        query[key] = value;
                    }
                },
            );
        }
        if (clamped > 1) {
            query.page = String(clamped);
        }
        router.get(viewAll.url({ query }), {
            preserveState: true,
            preserveScroll: false,
        });
        document
            .getElementById('view-all-grid')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document
            .getElementById('view-all-heading')
            ?.focus({ preventScroll: true });
    };

    return (
        <AppLayout
            seo={pageSeo.viewAll}
            header={<Header tone="onLight" />}
            background="canvas"
        >
            <Section width="contained" className="bg-canvas">
                <Section
                    width="full"
                    className={viewAllFrame}
                    y="pt-6 pb-8 md:pt-viewall-top md:pb-viewall-bottom"
                >
                    <ViewAllHeader />

                    <Section
                        id="view-all-grid"
                        width="full"
                        y="pt-4 md:pt-viewall-grid-top"
                        className="scroll-mt-6"
                    >
                        {visibleDestinations.length > 0 ? (
                            <DestinationGrid
                                destinations={visibleDestinations}
                            />
                        ) : (
                            <p className="text-steel py-16 text-center">
                                No destinations found in this province yet.
                            </p>
                        )}
                    </Section>
                    <p aria-live="polite" className="sr-only">
                        {`Page ${page} of ${totalPages}`}
                    </p>
                    <Section width="full" y="pt-10 md:pt-viewall-pagination">
                        <Pagination
                            page={page}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                        />
                    </Section>
                </Section>
            </Section>
        </AppLayout>
    );
}
