import { useRef, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    Heart,
    Menu,
    Search,
    User as UserIcon,
    X,
    type LucideIcon,
} from 'lucide-react';
import { fontPrimary } from '@/config/theme';
import { desktopNav, mobileNav } from '@/config/navigation';
import { siteBrand, siteRoutes, headerCopy } from '@/config/site';
import { IMAGES } from '@/config/images';
import { cn } from '@/lib/utils';
import { useFocusTrap } from '@/lib/useFocusTrap';
import type { PageProps } from '@/types';

interface HeaderProps {
    tone?: 'onDark' | 'onLight';
    mdTone?: 'onDark' | 'onLight';
    className?: string;
}

const headerIconLinkBase =
    'p-1 transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:outline-none';

interface HeaderIconLink {
    href: string;
    label: string;
    Icon: LucideIcon;
    /** Extra link classes beyond `headerIconLinkBase`. */
    className?: string;
    /** Extra icon classes beyond the shared icon size scale. */
    iconClassName?: string;
}

const headerIconSizeClasses = 'h-5 w-5 lg:h-6 lg:w-6';

type HeaderTone = NonNullable<HeaderProps['tone']>;

/**
 * Per-tone classes. The `md:*` variants are spelled out statically so
 * Tailwind's scanner sees every class — interpolated `md:${...}` strings
 * are never compiled into CSS.
 */
const toneClasses: Record<
    HeaderTone,
    { ink: string; ring: string; mdInk: string; mdRing: string }
> = {
    onLight: {
        ink: 'text-ink',
        ring: 'focus-visible:ring-ink',
        mdInk: 'md:text-ink',
        mdRing: 'md:focus-visible:ring-ink',
    },
    onDark: {
        ink: 'text-white',
        ring: 'focus-visible:ring-white',
        mdRing: 'md:focus-visible:ring-white',
        mdInk: 'md:text-white',
    },
};

const Header = ({ tone = 'onDark', mdTone, className }: HeaderProps) => {
    const { auth } = usePage<PageProps>().props;
    const user = auth?.user ?? null;
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const mobileMenuRef = useRef<HTMLDivElement>(null);

    useFocusTrap({
        ref: mobileMenuRef,
        active: isMobileMenuOpen,
        onClose: () => setIsMobileMenuOpen(false),
    });

    const onLight = tone === 'onLight';
    const ink = cn(
        toneClasses[tone].ink,
        mdTone && toneClasses[mdTone].mdInk,
    );
    const ring = cn(
        toneClasses[tone].ring,
        mdTone && toneClasses[mdTone].mdRing,
    );
    const logoTone = cn(
        onLight && 'brightness-0',
        mdTone === 'onLight' && 'md:brightness-0',
        mdTone === 'onDark' && 'md:brightness-100',
    );

    const profileHref = user ? siteRoutes.user : siteRoutes.login;

    const headerIconLinks: HeaderIconLink[] = [
        {
            href: profileHref,
            label: headerCopy.savedLabel,
            Icon: Heart,
            className: 'xl:p-0',
            iconClassName: 'xl:h-8 xl:w-8',
        },
        {
            href: siteRoutes.viewAll,
            label: headerCopy.searchLabel,
            Icon: Search,
            className: 'xl:p-0',
            iconClassName: 'xl:h-8 xl:w-8',
        },
        {
            href: profileHref,
            label: user
                ? headerCopy.profileLabel(user.name)
                : headerCopy.signInLabel,
            Icon: UserIcon,
            className:
                'relative rounded-full bg-black/30 xl:flex xl:size-12 xl:items-center xl:justify-center xl:bg-surface-cream xl:p-0 xl:text-ink',
            iconClassName: 'xl:h-6 xl:w-6',
        },
    ];

    return (
        <>
            {/* Top padding lives on the wrapper so the header box equals the
                content band; the absolutely centred nav then shares the
                logo/icon axis instead of centring on the padding box. */}
            <div className="relative z-50 w-full pt-6 md:pt-10">
                <header
                    className={cn(
                        'relative mx-auto flex w-full max-w-container items-center justify-between bg-transparent px-page-gutter min-[1440px]:pr-header-inset-r min-[1440px]:pl-header-inset-l',
                        className,
                    )}
                >
                    <Link
                        href={siteRoutes.home}
                        aria-label={siteBrand.homeLabel}
                        className="flex shrink-0 items-center justify-center rounded-sm focus-visible:ring-2 focus-visible:outline-none"
                    >
                        <img
                            src={IMAGES.logo.jackYak}
                            alt={siteBrand.logoAlt}
                            className={cn(
                                'h-12 w-auto object-contain md:h-16 lg:h-20 xl:h-logo',
                                logoTone,
                            )}
                        />
                    </Link>

                    <nav
                        aria-label="Primary"
                        className="hidden items-center justify-center md:flex xl:absolute xl:top-1/2 xl:left-1/2 xl:-translate-x-1/2 xl:-translate-y-1/2"
                    >
                        <ul
                            className={cn(
                                fontPrimary,
                                'flex items-center gap-8 text-2xl leading-tight font-semibold lg:gap-12 xl:gap-7.5 xl:leading-body-lg',
                                ink,
                            )}
                        >
                            {desktopNav.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        prefetch
                                        className="transition-opacity hover:opacity-80"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div
                        className={cn(
                            'hidden items-center gap-4 md:flex lg:gap-6 xl:gap-16',
                            ink,
                        )}
                    >
                        {headerIconLinks.map(
                            ({ href, label, Icon, className, iconClassName }) => (
                                <Link
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className={cn(
                                        headerIconLinkBase,
                                        className,
                                        ring,
                                    )}
                                >
                                    <Icon
                                        className={cn(
                                            headerIconSizeClasses,
                                            iconClassName,
                                        )}
                                    />
                                </Link>
                            ),
                        )}
                    </div>

                    <button
                        type="button"
                        aria-label={headerCopy.openMenuLabel}
                        aria-expanded={isMobileMenuOpen}
                        className={cn(
                            'cursor-pointer p-3 transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:outline-none md:hidden',
                            ink,
                            ring,
                        )}
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <Menu className="h-6 w-6" />
                    </button>
                </header>
            </div>

            {isMobileMenuOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={headerCopy.menuLabel}
                    className="fixed inset-0 z-modal md:hidden"
                >
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />

                    <div
                        ref={mobileMenuRef}
                        className="w-sidebar absolute top-0 left-0 flex h-full flex-col bg-white shadow-lg"
                    >
                        <div className="flex items-center justify-end p-4">
                            <button
                                type="button"
                                aria-label={headerCopy.closeMenuLabel}
                                className="flex h-8 w-8 items-center justify-center"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <X className="text-ink h-5 w-5" />
                            </button>
                        </div>

                        <div className="px-5 pt-2 pb-6">
                            <Link
                                href={siteRoutes.home}
                                onClick={() => setIsMobileMenuOpen(false)}
                                aria-label={siteBrand.homeLabel}
                            >
                                <img
                                    src={IMAGES.logo.jackYak}
                                    alt={siteBrand.logoAlt}
                                    className="h-logo w-logo object-contain brightness-0"
                                />
                            </Link>
                            {user ? (
                                <p
                                    className={cn(
                                        fontPrimary,
                                        'text-ink pt-4 text-sm font-semibold',
                                    )}
                                >
                                    {headerCopy.greeting(user.name)}
                                </p>
                            ) : (
                                <Link
                                    href={siteRoutes.login}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={cn(
                                        fontPrimary,
                                        'text-cta-accent pt-4 text-sm font-bold underline-offset-4 hover:underline',
                                    )}
                                >
                                    {headerCopy.signInNudge}
                                </Link>
                            )}
                        </div>

                        <nav
                            aria-label="Mobile"
                            className="flex-1 overflow-y-auto px-5 py-2"
                        >
                            <ul
                                className={cn(
                                    fontPrimary,
                                    'text-base-md text-ink flex flex-col leading-itinerary-19 font-medium',
                                )}
                            >
                                {mobileNav.map((item) => (
                                    <li key={item.href} className="py-2">
                                        <Link
                                            href={item.href}
                                            onClick={() =>
                                                setIsMobileMenuOpen(false)
                                            }
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                                <li className="py-2">
                                    {user ? (
                                        <Link
                                            href={siteRoutes.user}
                                            onClick={() =>
                                                setIsMobileMenuOpen(false)
                                            }
                                        >
                                            {headerCopy.accountLabel}
                                        </Link>
                                    ) : (
                                        <Link
                                            href={siteRoutes.login}
                                            onClick={() =>
                                                setIsMobileMenuOpen(false)
                                            }
                                        >
                                            {headerCopy.signInLabel}
                                        </Link>
                                    )}
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            )}
        </>
    );
};

export default Header;
