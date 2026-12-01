export const fontPrimary = 'font-manrope';

export const fontQuote = 'font-poppins';

export const fontQuoteMark = 'font-roboto';

export const eyebrow = 'font-manrope text-xs-md font-bold text-text-primary';

export const destCardTitle =
    'font-manrope text-xs-sm leading-tight font-bold text-ink';

export const pageShell = 'mx-auto flex w-full max-w-full flex-col items-center';

/**
 * Shared 1440px design frame.
 *
 * Design canvases use a 1440px artboard with ~74px side gutters (1292px of
 * content). Real screens are wider, so the frame stays centred and capped at
 * 1440 while the gutter scales fluidly down to the site's 24px mobile gutter.
 * Use these tokens for every new page instead of adding one-off px values.
 */
export const designFrame = 'mx-auto w-full max-w-container';
export const pageGutter = 'px-page-gutter';
export const designCanvas = `${designFrame} ${pageGutter}`;

/** View All sits on the shared canvas, with its cards on a 1238px inner frame. */
export const viewAllPage = `w-full bg-canvas ${designCanvas}`;
export const viewAllFrame = 'mx-auto flex w-full max-w-viewall flex-col';

/**
 * Guide follows the same 1238px inner frame as View All so its section
 * headings, cards, and trust strip all share one left edge.
 */
export const guidePage = `w-full ${designCanvas}`;
export const guideFrame = 'mx-auto w-full max-w-viewall';

/**
 * Home uses the same 1238px inner frame as Guide/View All. The header, hero,
 * About, Discover, and Top Destinations content all share this left edge at
 * 1440, matching the Figma x≈101 positions.
 */
export const homeFrame = 'mx-auto w-full max-w-viewall';

/**
 * Narrow 1238px frame for a section that supplies its own page gutter.
 * At 1440 the content sits at x=101; wider screens stay centred, and below
 * 1440 the gutters fall back to the shared fluid page gutter.
 */
export const contentFrame = 'w-content-frame';

export const sectionPadding = 'py-5 md:py-0';

export const sectionPadX = 'px-6 md:px-12 lg:px-24';

export const sectionInner = `mx-auto w-full max-w-container ${sectionPadX}`;

export const headingSection =
    'font-manrope text-lg-xl leading-display-tight font-bold text-text-primary uppercase md:text-3xl-4xl';

export const headingSubsection =
    'font-manrope text-xl-2xl leading-display-tight font-bold text-text-primary md:text-3xl-4xl';

export const bodyText =
    'font-manrope text-sm-base leading-display-tight font-normal text-text-primary md:text-xl-2xl';

export const bodyTextSmall =
    'font-manrope text-sm-base leading-display-tight font-normal text-text-primary';

export const ctaMobile =
    'font-manrope flex h-cta-pill w-fit items-center justify-center gap-2 rounded-full bg-cta-accent px-3 text-xs-sm leading-4 font-bold text-white';

export const ctaIconCircle =
    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-cream';

export const imagePlaceholder = 'bg-bg-placeholder bg-contain bg-center';

export const imageRoundedLg = `${imagePlaceholder} rounded-image`;

export const imageRoundedXl = `${imagePlaceholder} rounded-2xl`;

export const coverImageAbsolute = 'absolute inset-0 h-full w-full object-cover';

export const viewAllLink =
    'font-manrope flex items-center gap-1 text-xs-sm font-bold tracking-wide text-cta-accent md:text-md-lg md:text-ink';

export const destCard =
    'mx-auto flex w-full max-w-dest-card flex-col items-center';

export const destCardImage =
    'bg-bg-placeholder rounded-t-card md:shadow-card relative aspect-dest-card w-full overflow-hidden md:rounded-dest-image';

export const destCardBadge =
    'bg-canvas absolute top-1.5 left-1.5 flex h-6 w-auto max-w-[calc(100%-12px)] items-center gap-1 rounded-md px-1.5 md:top-dest-badge-top md:left-4 md:h-10 md:w-dest-badge-w md:max-w-[calc(100%-32px)] md:gap-dest-badge md:rounded-dest-badge md:px-dest-badge-pad';

export const destCardBadgeText =
    'font-manrope text-midnight truncate text-xs-sm leading-tight font-bold tracking-card md:text-md-lg md:leading-card-desktop';

export const destCardPanel =
    'shadow-card rounded-b-card relative z-10 w-full bg-white px-2 pt-1.5 pb-1.5 md:-mt-2 md:w-[calc(100%-4px)] md:rounded-dest-panel md:px-dest-panel md:pt-7 md:pb-5';

export const destCardName =
    'font-manrope text-ink text-xs-sm leading-card-title font-bold tracking-card md:text-xl-2xl md:leading-card-display';

export const destCardTagline =
    'font-manrope text-ink mt-0.5 text-2xs leading-card-meta font-normal tracking-card md:mt-2.5 md:text-md-lg md:leading-card-desktop md:font-semibold';

export const destCardMetaRow =
    'mt-1.5 flex items-center gap-1 md:mt-5 md:gap-1.5';

export const destCardMetaText =
    'font-manrope text-ink text-2xs leading-card-meta font-bold tracking-card md:text-md-lg md:leading-card-desktop';

export const destCardExplore =
    'md:text-cta ml-auto leading-card-meta md:leading-card-desktop';

export const carouselDotsWrap = 'flex items-center justify-center gap-2';

export const carouselDot = 'rounded-full';

export const authTitle = 'font-manrope text-2xl font-bold text-ink';

export const authLabel = 'font-manrope text-sm font-bold text-ink';

export const authInput =
    'font-manrope h-auth-field w-full rounded-auth border border-frost-line bg-white px-3 text-xs font-bold text-ink outline-none placeholder:text-fog focus:border-ink lg:bg-frost';

export const authButton =
    'font-manrope flex h-auth-field w-full items-center justify-center rounded-auth bg-pine text-sm font-bold text-white';

export const authButtonCta = `${authButton} bg-cta`;

export const authSocialButton =
    'font-manrope flex h-auth-field w-full items-center justify-center gap-2.5 rounded-auth border border-frost-line bg-white text-xs font-bold text-ink lg:bg-frost';

export const authDividerLine = 'h-px flex-1 bg-divider';

export const formError = 'font-manrope pt-1.5 text-xs font-medium text-red-500';

export const formErrorBorder = 'border-red-400';

export const quizLabel =
    'font-manrope text-sm-md leading-5 font-medium text-midnight';

export const quizInput =
    'font-manrope h-quiz-input w-full rounded-md border border-quiz-line bg-white px-4 text-sm-md font-medium text-midnight outline-none placeholder:text-mist focus:border-midnight';

export const quizOption = 'font-manrope text-base-md font-medium text-mist';

export const quizButton =
    'font-manrope flex h-12 w-full items-center justify-center rounded-md bg-midnight text-lg-xl font-bold text-white';

export const quizNote =
    'font-manrope text-sm-md leading-5 font-medium text-subtle';

export const quizQuestionRow =
    'grid grid-cols-1 items-center gap-3 py-6 lg:grid-cols-[220px_1fr] lg:gap-6';

export const userCard =
    'shadow-card w-full rounded-xl bg-white p-5 md:rounded-none md:p-10';

export const authLabelFirst = 'pt-5 pb-1.5';

export const authLabelRest = 'pt-4 pb-1.5';

export const authLink = 'text-cta-accent';

export const heroDisplayFont = "'EB Garamond', Georgia, serif";

export const aboutHeroTitle =
    'font-display text-3xl-4xl  font-medium text-ink xs:text-display xs:leading-about md:text-white xl:text-about-display xl:leading-about-display';

export const aboutSectionTitle =
    'font-manrope text-md-lg leading-snug font-bold text-ink md:text-section-xl md:leading-section-xl';

export const aboutHeading =
    'font-manrope text-md-lg leading-snug font-bold text-ink md:text-4xl';

export const aboutSubhead =
    'font-manrope text-base-md leading-snug font-bold text-ink md:text-2xl-3xl';

export const aboutBody =
    'font-manrope text-xs-sm leading-snug font-medium text-text-primary md:text-xl-2xl';

export const aboutBar = 'bg-bg-placeholder h-3.5 w-1.5 shrink-0 md:h-7 md:w-3';

export const aboutCta =
    'font-manrope flex h-about-cta-sm w-about-cta-sm-w items-center justify-center rounded-full bg-ink text-xs-sm font-normal text-white md:h-about-cta md:w-full md:max-w-content-md md:bg-cta md:text-xl-2xl';

export const aboutNote =
    'font-manrope text-xs-sm leading-snug font-medium text-black md:text-xl-2xl';

export const userName =
    'font-manrope text-md-lg leading-snug font-medium text-ink md:text-2xl-3xl';

export const userMuted =
    'font-manrope text-xs-md leading-snug font-medium text-haze md:text-lg-xl';

export const userSectionTitle =
    'font-manrope text-md-lg leading-snug font-medium text-ink md:text-xl-2xl md:text-black';

export const userRowDark =
    'font-manrope text-xs-md leading-snug font-medium text-ink md:text-black md:text-md-lg';

export const userRow =
    'font-manrope text-xs-md leading-snug font-medium text-ink md:text-lg-xl';

export const userEditButton =
    'font-manrope flex h-user-edit-sm w-user-edit-sm-w items-center justify-center gap-2 rounded-md bg-cta-accent text-xs-sm font-medium text-white md:h-14 md:w-user-edit-md md:gap-3 md:bg-cta md:text-lg-xl';

export const userRowArrow = 'text-ink size-3 shrink-0 md:size-5';

export const userSignOut =
    'font-manrope text-xs-md leading-snug font-semibold text-cta-ember md:text-md-lg';

export const modalTitle =
    'font-manrope text-modal leading-tight font-semibold text-ink';

export const modalDivider = 'border-hairline mt-6 border-t';

// Quiz and modal selects intentionally share styling; one pair defines it and
// the other aliases it so per-surface names survive a future divergence.
export const quizSelectTrigger = 'cursor-pointer appearance-none pr-10';

export const quizSelectChevron =
    'text-mist pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2';

export const modalSelectTrigger = quizSelectTrigger;

export const modalSelectChevron = quizSelectChevron;

export const modalSubtitle =
    'font-manrope text-md-lg leading-relaxed font-medium text-ink';

export const modalLabel =
    'font-manrope text-md-lg leading-snug font-medium text-midnight';

export const modalInputBase =
    'font-manrope h-modal-input w-full rounded-md border border-quiz-line bg-white text-md-lg font-medium text-ink outline-none placeholder:text-mist focus:border-ink';

export const modalInput = `${modalInputBase} px-4`;

export const modalHint =
    'font-manrope text-md-lg leading-snug font-medium text-mist';

export const modalTextarea =
    'font-manrope h-modal-textarea w-full rounded-lg border border-haze bg-white p-4 text-md-lg leading-snug font-medium text-ink outline-none placeholder:text-mist focus:border-ink';

export const modalPrimary =
    'font-manrope flex h-modal-button w-36 items-center justify-center rounded-lg bg-ink text-base-md font-bold text-white transition-opacity hover:opacity-90';

export const modalGhost =
    'font-manrope flex h-modal-button w-36 items-center justify-center rounded-lg border border-black bg-white text-base-md font-bold text-pine transition-opacity hover:opacity-80';

export const itinPage = `font-manrope flex w-full flex-col bg-canvas ${designCanvas} pb-10 md:pb-16`;

export const itinRailOrange =
    'w-1 shrink-0 self-stretch rounded-full bg-cta-accent md:w-1.5';

export const itinRailTeal =
    'w-1 shrink-0 self-stretch rounded-full bg-cta md:w-1.5';

export const itinH2 =
    'font-inter text-md-lg leading-9 font-bold tracking-itinerary-tight text-ink md:text-3xl-4xl';

export const itinAltTitle =
    'font-inter text-base leading-9 font-bold tracking-itinerary-tight text-ink md:text-3xl-4xl';

export const itinTitleBar =
    'bg-cta ml-3.5 hidden h-1 w-12 rounded-full md:ml-4 md:block';

export const itinBody =
    'font-inter text-xs-md leading-5 font-normal text-abyss md:text-md-lg md:leading-itinerary-26';

export const itinCard =
    'rounded-2xl border border-line-soft bg-white shadow-card';

export const itinDayCard =
    'rounded-itinerary-card flex min-h-day-card-h snap-start items-center gap-2.5 bg-white p-2 pl-3 shadow-card xs2:gap-3.5 xs2:p-2.5 xs2:pl-4 md:h-auto md:min-h-day-card-desktop-h md:snap-align-none md:gap-4 md:p-1 md:shadow-none md:ring-1 md:ring-line-soft';

export const itinDayThumb =
    'rounded-itinerary-thumb h-day-thumb-compact w-day-thumb-compact shrink-0 object-cover xs2:h-day-thumb-h xs2:w-day-thumb-w md:h-day-thumb-desktop-h md:w-day-thumb-desktop-w md:rounded-itinerary-card';

export const itinDayText =
    'flex min-w-0 flex-1 flex-col justify-center gap-2.5 md:gap-5';

export const itinDayLabel =
    'font-inter text-sm-md leading-5 font-bold text-cta-accent xs2:text-md-lg xs2:leading-itinerary-22 md:text-cta';

export const itinDayPlace =
    'font-inter line-clamp-2 text-sm-md leading-5 font-bold tracking-card break-word text-ink xs2:text-md-lg xs2:leading-itinerary-22 md:text-xl-2xl md:leading-itinerary-33';

export const itinDaySub =
    'font-inter line-clamp-2 text-2xs leading-4 font-bold break-word text-ink xs2:text-xs-md md:text-md-lg md:leading-itinerary-22';

export const itinUnitPillBase =
    'font-inter text-xs-md text-slate-text md:text-slate-mute flex items-center justify-center rounded-full border uppercase md:h-8';

export const itinUnitPillActive = 'border-sky-line bg-sky-tint font-bold';

export const itinUnitPillIdle = 'border-ash bg-white font-medium';
