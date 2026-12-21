export interface Notice {
  slug: string;
  status: 'Confirmed' | 'Being Reviewed' | 'Active' | 'Ended' | 'Archived';
  category: string;
  updateType: string;
  publishedDate: string;
  lastReviewedDate: string;
  headline: string;
  summary: string;
  sourceLabel?: string;
  sourceUrl?: string;
  sourceVerified?: boolean;
  /** 1200x630 banner image. Optional — cards render fine without one. */
  image?: string;
  imageAlt?: string;
  /** Which Yono-related platform/app this notice is about, if entity-specific. */
  entity?: string;
  /** What the situation was before this change. Omit rather than guess. */
  previousState?: string;
  /** What the situation is now. Omit rather than guess. */
  currentState?: string;
  /** What the reader should know or do as a result. Omit rather than guess. */
  userAction?: string;
}

export const notices: Notice[] = [
  {
    slug: 'kkk-rummy-is-now-live',
    status: 'Confirmed',
    category: 'Game Updates',
    updateType: 'Platform Launch',
    publishedDate: 'December 21, 2026',
    lastReviewedDate: 'December 21, 2026',
    headline: 'KKK Rummy Has Launched',
    summary:
      'KKK Rummy went live at 8:00 AM IST on 21 December 2026 and now has a download link in the All Yono directory. The link opens a page branded Saga Slots, which the operator confirmed is the KKK Rummy link. Its operator, game list, bonus, deposit and withdrawal terms have not been confirmed by AllYonoUpdate.com.',
    sourceLabel: 'sagaslots22.com',
    sourceUrl: 'https://www.sagaslots22.com/?code=LD5VVCWCXMS&t=1797826392',
    sourceVerified: false,
    entity: 'KKK Rummy',
    previousState: 'Launch date set for 21 December 2026, 8:00 AM IST, with no download link published.',
    currentState: 'Launched. The app page and directory record now carry its download link.',
    userAction:
      'Use the KKK Rummy app page for the link. Treat its games, bonus, deposit and withdrawal terms as unknown until we confirm them.',
  },
  {
    slug: '777-game-link-opens-123-rummy',
    status: 'Confirmed',
    category: 'App Changes',
    updateType: 'Link Change',
    publishedDate: 'December 14, 2026',
    lastReviewedDate: 'December 14, 2026',
    headline: '777 Game Links Now Open the 123 Rummy Site',
    summary:
      'Both addresses recorded for 777 Game, 777game0.com and 777game2.com, redirected to 123rummy2.com when checked on 14 December 2026. No announcement explaining the change has been found, so AllYonoUpdate.com does not know whether it is a rename, a merger or a temporary redirect.',
    sourceVerified: false,
    entity: '777 Game',
    previousState: 'Recorded with a download link at 777game0.com.',
    currentState: 'Both recorded addresses redirect to the 123 Rummy site. The Download button has been removed from the 777 Game app page.',
    userAction:
      'Do not assume a 777 Game account or balance will work in 123 Rummy. If you have money in 777 Game, contact support inside the app you already have.',
  },
  {
    slug: 'spin-dost-is-now-live',
    status: 'Confirmed',
    category: 'Game Updates',
    updateType: 'Platform Launch',
    publishedDate: 'December 1, 2026',
    lastReviewedDate: 'December 1, 2026',
    headline: 'Spin Dost Is Now Live',
    summary:
      "Spin Dost launched on 1 December 2026 at 8:00 AM IST as a new real-money gaming app on the Yono network and has joined the All Yono directory with a recorded download link. Its game type, welcome bonus, minimum deposit, and minimum withdrawal have not yet been independently confirmed by AllYonoUpdate.com.",
    sourceLabel: 'spindostagenthub.me',
    sourceUrl: 'https://spindostagenthub.me/?code=HVSPA1H57CQ&t=1796093073',
    sourceVerified: false,
    entity: 'Spin Dost',
    previousState: 'Scheduled to launch 1 December 2026; not yet listed with a working download link.',
    currentState: 'Live, with a recorded download link. Its app page and directory record have been updated accordingly.',
    userAction: "Review the Spin Dost app page for the current download link, and treat its game type, bonus, deposit, and withdrawal details as unconfirmed until independently checked.",
  },
  {
    slug: 'rush-gala-is-now-live',
    status: 'Confirmed',
    category: 'Game Updates',
    updateType: 'Platform Launch',
    publishedDate: 'November 23, 2026',
    lastReviewedDate: 'November 23, 2026',
    headline: 'Rush Gala Is Now Live',
    summary:
      "Rush Gala launched on 23 November 2026 at 8:00 AM IST as a new real-money multi-game casino-style app (slots, fishing, fly, and roulette) on the Yono network and has joined the All Yono directory with a recorded download link. The operator's own listing cites a Rs.50-500 random welcome bonus, a Rs.50-100 minimum deposit, and a Rs.100 minimum withdrawal; AllYonoUpdate.com has not independently verified any of these figures.",
    sourceLabel: 'rushgala.club',
    sourceUrl: 'https://rushgala.club/?code=MBZQC5NXWUP&t=1795408331',
    sourceVerified: false,
    entity: 'Rush Gala',
    previousState: 'Scheduled to launch 23 November 2026; not yet listed with a working download link.',
    currentState: 'Live, with a recorded download link. Its app page and directory record have been updated accordingly, and it now leads the Featured Promo Codes preview on the homepage.',
    userAction: "Review the Rush Gala app page for the current download link, and treat the welcome-bonus, deposit, and withdrawal figures as unverified until independently confirmed.",
  },
  {
    slug: '123-rummy-is-now-live',
    status: 'Confirmed',
    category: 'Game Updates',
    updateType: 'Platform Launch',
    publishedDate: 'November 16, 2026',
    lastReviewedDate: 'November 16, 2026',
    headline: '123 Rummy Is Now Live',
    summary:
      "123 Rummy launched on 16 November 2026 at 8:00 AM IST as a new real-money rummy app on the Yono network and has joined the All Yono directory with a recorded download link. No welcome bonus or promo code has been announced at launch, and AllYonoUpdate.com has not independently verified any bonus or referral terms.",
    sourceLabel: '123rummy2.com',
    sourceUrl: 'https://www.123rummy2.com/?code=HT9PS5WTMED&t=1794797556',
    sourceVerified: false,
    entity: '123 Rummy',
    previousState: 'Scheduled to launch 16 November 2026; not yet listed with a working download link.',
    currentState: 'Live, with a recorded download link. Its app page and directory record have been updated accordingly, and it now leads the Featured Promo Codes preview on the homepage.',
    userAction: "Review the 123 Rummy app page for the current download link, and treat any welcome-bonus or promo-code claim as unverified until confirmed.",
  },
  {
    slug: '101z-download-link-unreachable',
    status: 'Confirmed',
    category: 'App Changes',
    updateType: 'Link Restored',
    publishedDate: 'November 7, 2026',
    lastReviewedDate: 'December 13, 2026',
    headline: '101Z Download Link Restored',
    summary:
      "The recorded 101Z download link (101zvip2.com) stopped resolving on 7 November 2026. A replacement link, 101z19.com, was confirmed live on 13 December 2026, and this site's 101Z record has been updated accordingly.",
    sourceVerified: false,
    entity: '101Z',
    previousState: 'Download domain (101zvip2.com) failed to resolve as of 7 November 2026. No replacement link had been confirmed.',
    currentState: 'A replacement download link, 101z19.com, was confirmed live on 13 December 2026. This site\'s 101Z app page now points to it.',
    userAction: "Use the 101Z link currently shown on this site's app page, which now points to the confirmed-live replacement (101z19.com). AllYonoUpdate.com has not independently verified any bonus, deposit, or withdrawal terms shown on the operator's own site.",
  },
  {
    slug: 'bet-213-download-link-unreachable',
    status: 'Confirmed',
    category: 'App Changes',
    updateType: 'Broken Link',
    publishedDate: 'November 7, 2026',
    lastReviewedDate: 'December 14, 2026',
    headline: 'Bet 213 Download Link No Longer Resolves',
    summary:
      "The recorded Bet 213 download link (bet213.cc) no longer resolves — the domain fails DNS lookup entirely. This record has been updated to reflect the broken link rather than silently showing an outdated URL as current.",
    sourceVerified: false,
    entity: 'Bet 213',
    previousState: 'Download link recorded and presumed working, last checked 25 June 2026.',
    currentState: 'Download domain (bet213.cc) fails to resolve as of 7 November 2026. A second recorded address, bet213app.com, also had no DNS record on 14 December 2026. No replacement link has been confirmed, and the Download button has been removed from the app page.',
    userAction: "Wait for this notice to be updated with a working replacement before downloading. If you have a current, working Bet 213 link, it has not been independently verified by AllYonoUpdate.com.",
  },
  {
    slug: 'cash-rummy-is-now-live',
    status: 'Confirmed',
    category: 'Game Updates',
    updateType: 'Platform Launch',
    publishedDate: 'November 5, 2026',
    lastReviewedDate: 'November 5, 2026',
    headline: 'Cash Rummy Is Now Live',
    summary:
      "Cash Rummy launched on 5 November 2026 at 8:00 AM IST as a 10-game platform on the Yono network (Rummy, Ludo, Poker, Crash, Andar Bahar, Wingo Lottery, 7 Up Down, Dragon & Tiger, Jhandi Munda, Roulette) and has joined the All Yono directory with a recorded download link at cashrummy99.com. The app's own listing states a ₹50-500 welcome bonus and ₹100 minimum withdrawal, neither independently verified by AllYonoUpdate.com.",
    sourceLabel: 'cashrummy99.com',
    sourceUrl: 'https://www.cashrummy99.com/?code=RS9XV2AA&t=1793849345',
    sourceVerified: false,
    entity: 'Cash Rummy',
    previousState: 'Not yet listed in the All Yono directory.',
    currentState: 'Live, with a recorded download link at cashrummy99.com. Its app page and directory record have been updated accordingly, and it now leads the Featured Promo Codes preview on the homepage.',
    userAction: "Review the Cash Rummy app page for the current download link, and treat the welcome-bonus and minimum-withdrawal figures on the platform's own listing as unverified.",
  },
  {
    slug: 'spin-rummy-is-now-live',
    status: 'Confirmed',
    category: 'Game Updates',
    updateType: 'Platform Launch',
    publishedDate: 'October 30, 2026',
    lastReviewedDate: 'October 30, 2026',
    headline: 'Spin Rummy Is Now Live',
    summary:
      "Spin Rummy launched on 30 October 2026 at 8:00 AM IST and has joined the All Yono directory with a recorded download link at spinrummy.cx. The homepage launch countdown has been removed now that the app is available. AllYonoUpdate.com has not independently verified any bonus, welcome offer, or promo code for the platform, and does not host the Spin Rummy APK file.",
    sourceLabel: 'spinrummy.cx',
    sourceUrl: 'https://spinrummy.cx/?code=31X42Q6DH9P&t=1793332810',
    sourceVerified: false,
    entity: 'Spin Rummy',
    previousState: 'Scheduled to launch on 30 October 2026 at 8:00 AM IST, with no download link, welcome bonus, or promo code recorded.',
    currentState: 'Live, with a recorded download link at spinrummy.cx. Its launch-status and promo-code pages have been updated accordingly.',
    userAction: "Review the Spin Rummy launch status page for the current download link, and treat any bonus, welcome offer, or promo-code claim outside this site as unverified.",
  },
  {
    slug: 'vip-rummy-is-now-live',
    status: 'Confirmed',
    category: 'Game Updates',
    updateType: 'Platform Launch',
    publishedDate: 'October 20, 2026',
    lastReviewedDate: 'October 20, 2026',
    headline: 'VIP Rummy Is Now Live',
    summary:
      "VIP Rummy launched on 20 October 2026 from 8:00 AM IST and has joined the All Yono directory with a recorded download link at viprummy6.com. The homepage launch countdown has been removed now that the app is available. AllYonoUpdate.com has not independently verified any bonus, welcome offer, or promo code shown on the platform's own website, and does not host the VIP Rummy APK file.",
    sourceLabel: 'viprummy6.com',
    sourceUrl: 'https://viprummy6.com/?code=XSDWNSC153Q&t=1792476153',
    sourceVerified: false,
    entity: 'VIP Rummy',
    previousState: 'Scheduled to launch on 20 October 2026 at 8:00 AM IST, with no download link, welcome bonus, or promo code recorded.',
    currentState: 'Live, with a recorded download link at viprummy6.com. Its app page and directory record have been updated accordingly.',
    userAction: "Review the VIP Rummy app page for the current download link, and treat any bonus, welcome offer, or promo-code claim on the platform's own website as unverified.",
  },
  {
    slug: 'jaiho-play-is-now-live',
    status: 'Confirmed',
    category: 'Game Updates',
    updateType: 'Platform Launch',
    publishedDate: 'October 15, 2026',
    lastReviewedDate: 'October 15, 2026',
    headline: 'Jaiho Play Is Now Live',
    summary:
      "Jaiho Play launched on 15 October 2026 from 8:00 AM IST and has joined the All Yono directory with a recorded download link at jaihogo.com. The homepage launch countdown has been removed now that the app is available. AllYonoUpdate.com has not independently verified any bonus, welcome offer, or promo code shown on the platform's own website, and does not host the Jaiho Play APK file.",
    sourceLabel: 'jaihogo.com',
    sourceUrl: 'https://jaihogo.com/?code=E4VW58CDZFY&t=1792035058',
    sourceVerified: false,
    entity: 'Jaiho Play',
    previousState: 'Scheduled to launch on 15 October 2026 at 8:00 AM IST, with no download link, welcome bonus, or promo code recorded.',
    currentState: 'Live, with a recorded download link at jaihogo.com. Its app page and directory record have been updated accordingly.',
    userAction: "Review the Jaiho Play app page for the current download link, and treat any bonus, welcome offer, or promo-code claim on the platform's own website as unverified.",
  },
  {
    slug: 'yono-777-launches-dedicated-events-site',
    status: 'Confirmed',
    category: 'Events & Notices',
    updateType: 'Platform Notice',
    publishedDate: 'June 21, 2026',
    lastReviewedDate: 'June 21, 2026',
    headline: 'Yono 777 Launches a Dedicated Events Site',
    summary:
      'Yono 777 now has a separate events website at yono777-events.com, where it is posting live tournament windows, daily code-hunt resets, and winner announcements. AllYonoUpdate.com has confirmed the site is live, but has not independently verified the reward amounts, code-hunt mechanics, or referral and "mission" programs described on it. Treat bonus, multiplier, and referral claims there as third-party marketing, and never share passwords, OTPs, or payment details through unofficial referral or mission programs.',
    sourceLabel: 'yono777-events.com',
    sourceUrl: 'https://yono777-events.com/',
    sourceVerified: false,
    image: '/images/notices/yono-777-events-site.jpg',
    imageAlt: 'Yono777-events.com homepage showing live events and rewards',
  },
];
