import { ArrowLeft } from 'lucide-react';
import { router } from '@inertiajs/react';
import { fontPrimary } from '@/config/theme';
import { siteRoutes } from '@/config/site';
import { viewAllHeaderCopy } from '@/config/destination';
import { cn } from '@/lib/utils';

export default function ViewAllHeader() {
    // View-all is reached from many places (map, destinations, guide…),
    // so back behaves like the browser back button and returns to
    // wherever the visitor came from. Only on a direct visit with no
    // history do we fall back to destinations.
    const goBack = () => {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            router.visit(siteRoutes.destinations);
        }
    };

    return (
        <div className="grid grid-cols-[1fr_auto_1fr] items-center">
            <button
                type="button"
                onClick={goBack}
                className={cn(
                    fontPrimary,
                    'text-text-primary tracking-card md:text-xl-2xl md:leading-body-lg flex cursor-pointer items-center gap-1 text-base leading-6 font-bold',
                )}
            >
                <ArrowLeft className="size-4 shrink-0 md:size-6" />
                {viewAllHeaderCopy.back}
            </button>
            <h1
                id="view-all-heading"
                tabIndex={-1}
                className={cn(
                    fontPrimary,
                    'text-text-primary tracking-card text-lg-xl md:text-3xl-4xl md:leading-viewall-title text-center leading-7 font-bold',
                )}
            >
                {viewAllHeaderCopy.title}
            </h1>
            <span aria-hidden="true" />
        </div>
    );
}
