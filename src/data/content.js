// Central content for the Mirevuno AI site.
// All copy is original phrasing (reworded from the reference site); brand
// facts (stats, rating, deposit minimum) are kept as supplied. Testimonials
// and legal copy are template text - review/replace before launch.

export const BRAND = 'Mirevuno AI'

export const SITE_URL = 'https://mirevuno-ai.com'

export const CONTACT_EMAIL = 'support@mirevuno-ai.com'

export const FORM_ENDPOINT = 'https://meridianc-au.com/webactive-gb.php'
export const OFFER_NAME = 'MirevunoAI-Site'

// Header menu. `to` renders a router link, `href` a home-page anchor.
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Contact Us', to: '/contact-us' },
  { label: 'FAQs', to: '/faqs' },
]

export const STATS = [
  { value: '4m+', label: 'Registered members worldwide' },
  { value: '98+', label: 'Countries served' },
  { value: '65+', label: 'Currencies supported' },
  { value: '24/7', label: 'Trading around the clock' },
  { value: '$500m+', label: 'In deposits processed' },
]

// Partner logo wall renders public/assets/img/svg/partner-1..8.svg
// (taken from the reference site - swap in real partner marks before launch).

export const ABOUT_CARDS = [
  {
    title: 'Analysis That Works Ahead of You',
    text: 'An integrated analysis engine keeps watch over global markets 24/7 and brings forward the opportunities that deserve your attention.',
    icon: 'chip',
  },
  {
    title: 'Orders Executed in a Flash',
    text: 'Confirm a trade and it goes through immediately - no queues, no delays, no sitting around waiting for a fill.',
    icon: 'bolt',
  },
  {
    title: 'A Dashboard That Makes Sense',
    text: 'Balances, results and history in one clean overview - designed for everyday people, not professional trading desks.',
    icon: 'gauge',
  },
]

export const BENEFITS = [
  {
    title: 'Made for First-Timers',
    text: 'No finance background needed. Step-by-step guidance takes you from signing up through to placing your very first trade.',
    icon: 'smile',
  },
  {
    title: 'Compliance You Can Count On',
    text: 'Mirevuno AI holds itself to the regulatory standards users around the world are entitled to expect.',
    icon: 'shield',
  },
  {
    title: 'A Gentle Starting Point',
    text: 'Create an account and get going from just $347 - an easy, low-pressure way to dip a toe in.',
    icon: 'coins',
  },
  {
    title: 'Every Fee on Display',
    text: 'All costs are shown upfront, before you commit to anything. The price on screen is exactly what you pay.',
    icon: 'receipt',
  },
  {
    title: 'Trade Whenever You Like',
    text: 'Markets are active around the clock - and with Mirevuno AI you can be too, from any device and any location.',
    icon: 'clock',
  },
  {
    title: 'Support Just a Message Away',
    text: 'A friendly support team is ready whenever a question pops up.',
    icon: 'headset',
  },
]

// Security & Transparency - doc section 10
export const SECURITY_FEATURES = [
  {
    title: 'Encrypted data',
    text: 'Your personal and payment details are protected with strong encryption.',
    icon: 'lock',
  },
  {
    title: 'Two-step verification',
    text: 'A second login check keeps anyone else out of your account.',
    icon: 'key',
  },
  {
    title: 'No hidden fees',
    text: 'You see every charge before you pay.',
    icon: 'receipt',
  },
  {
    title: 'Your money, your decisions',
    text: 'Mirevuno AI never opens or closes a trade without your approval.',
    icon: 'shield',
  },
]

// How to Get Started - doc section 6
export const STEPS = [
  {
    title: 'Register',
    text: 'Fill in your name, email and phone number to create your account.',
  },
  {
    title: 'Verify',
    text: 'Upload a valid ID. This one-time check keeps your account and funds safe.',
  },
  {
    title: 'Add funds',
    text: 'Make your first deposit with a payment method that works for you.',
  },
  {
    title: 'Follow your first signal',
    text: 'Choose a market, set your risk limits and review your first trade alert.',
  },
]

// How Mirevuno AI Signals Work - doc section 3
export const SIGNAL_STEPS = [
  {
    title: 'We study the market',
    text: 'Our analysts review price trends, key support and resistance levels and market-moving news.',
  },
  {
    title: 'We spot a setup',
    text: 'When a market lines up with our criteria, we turn it into a clear trade idea.',
  },
  {
    title: 'You receive the alert',
    text: 'It shows the asset, buy or sell direction, entry price, stop-loss, take-profit and the reason behind it.',
  },
  {
    title: 'You make the call',
    text: 'Follow the signal, adjust it to your own plan or skip it. The final decision is always yours.',
  },
]

// Quick Highlights - doc section 4
export const HIGHLIGHTS = [
  {
    title: 'Four markets, one login',
    text: 'Crypto, forex, stocks and commodities',
    icon: 'gauge',
  },
  {
    title: 'Clear explanations',
    text: 'A short, clear explanation attached to every alert',
    icon: 'eye',
  },
  {
    title: 'Trade anywhere',
    text: 'Full access from your phone, tablet or computer',
    icon: 'chip',
  },
  {
    title: 'Stay in control',
    text: 'Risk limits that you set and control',
    icon: 'shield',
  },
]

// Why Choose Us - doc section 5
export const WHY_CHOOSE_US = [
  {
    title: 'Written for real people',
    text: 'We skip the technical jargon and explain each trade idea the way a helpful friend would.',
    icon: 'smile',
  },
  {
    title: 'Research done for you',
    text: 'Hours of chart study are boiled down into one simple alert you can read in seconds.',
    icon: 'chip',
  },
  {
    title: 'Alerts that arrive on time',
    text: 'Get notified as soon as an opportunity appears, while it still matters.',
    icon: 'clock',
  },
  {
    title: 'Support that responds',
    text: 'Reach a real person through live chat or email whenever you have a question.',
    icon: 'headset',
  },
]

// Markets - doc section 7
export const MARKETS = [
  {
    title: 'Crypto',
    text: 'Receive signals on major digital currencies such as Bitcoin and Ethereum.',
    icon: 'coins',
  },
  {
    title: 'Forex',
    text: 'Trade the world’s most active currency pairs, including USD, EUR and GBP.',
    icon: 'swap',
  },
  {
    title: 'Stocks',
    text: 'Spot opportunities in shares of leading international companies.',
    icon: 'trendUp',
  },
  {
    title: 'Commodities',
    text: 'Catch price moves in gold, silver and oil.',
    icon: 'gem',
  },
]

// Features - doc section 8
export const PLATFORM_FEATURES = [
  {
    title: 'Explained signals',
    text: 'Every alert tells you what to trade and why, in plain language.',
    icon: 'eye',
  },
  {
    title: 'Exit levels on every trade',
    text: 'Stop-loss and take-profit points are set before you enter, so you always know your plan.',
    icon: 'target',
  },
  {
    title: 'Smart price alerts',
    text: 'Choose a price level and get notified the moment the market reaches it.',
    icon: 'bolt',
  },
  {
    title: 'Clean dashboard',
    text: 'Check your balance, active trades and results in one quick view.',
    icon: 'gauge',
  },
  {
    title: 'Browser-based access',
    text: 'No downloads needed. Log in from any device and start trading.',
    icon: 'chip',
  },
]

// Who It's For - doc section 9
export const AUDIENCE = [
  {
    title: 'New traders',
    text: 'Learn the market one clear, explained signal at a time.',
    icon: 'gauge',
  },
  {
    title: 'People with full-time jobs',
    text: 'Spend just a few minutes a day and still stay informed.',
    icon: 'clock',
  },
  {
    title: 'Experienced traders',
    text: 'Get a second opinion on your setups and discover opportunities in new markets.',
    icon: 'star',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Marcus D.',
    location: 'London, United Kingdom',
    avatar: '/assets/img/avatars/avatar-1.jpg',
    returnPct: '+17.9%',
    quote:
      'I arrived with zero market knowledge. The platform guided me through every stage, and within weeks I had settled into a routine I can count on.',
  },
  {
    name: 'Priya N.',
    location: 'Toronto, Canada',
    avatar: '/assets/img/avatars/avatar-2.jpg',
    returnPct: '+16.4%',
    quote:
      'It feels closer to my banking app than to trading software. Deposits, trades, withdrawals - everything simply works.',
  },
  {
    name: 'Jack T.',
    location: 'Singapore',
    avatar: '/assets/img/avatars/avatar-3.jpg',
    returnPct: '+18.7%',
    quote:
      'The AI engine keeps finding opportunities I would never spot on my own. It hums along in the background while I get on with my day job.',
  },
  {
    name: 'Amelia S.',
    location: 'Auckland, New Zealand',
    avatar: '/assets/img/avatars/avatar-4.jpg',
    returnPct: '+15.1%',
    quote:
      'The openness sold me. Fees appear before I confirm anything, and support calls are answered by an actual human.',
  },
  {
    name: 'Noah K.',
    location: 'Dubai, United Arab Emirates',
    avatar: '/assets/img/avatars/avatar-5.jpg',
    returnPct: '+17.2%',
    quote:
      'I began with the smallest deposit, just to test the water. Six months later it is a regular part of my month.',
  },
  {
    name: 'Isabella F.',
    location: 'Los Angeles, United States',
    avatar: '/assets/img/avatars/avatar-6.jpg',
    returnPct: '+16.9%',
    quote:
      '24/7 access fits my lifestyle exactly. I glance at my phone over morning coffee and leave the rest to automation.',
  },
]

export const BAND_QUOTES = [
  {
    quote: 'Signed up on a Tuesday and had my first trade closed by Friday. Honestly impressed.',
    author: 'Daniel K. - Sydney',
  },
]

// Home FAQs - doc section 12
export const FAQS = [
  {
    q: 'What is Mirevuno AI?',
    a: 'Mirevuno AI is a trading signals service. We analyze the markets and send you ready-to-act trade ideas with entry, stop-loss and take-profit levels.',
  },
  {
    q: 'How is a Mirevuno AI signal different from a random tip?',
    a: 'Every signal comes with clear exit levels and a written reason, so you understand the trade before you take it.',
  },
  {
    q: 'Can beginners use Mirevuno AI?',
    a: 'Yes. The alerts are written in simple language, and each one helps you learn how the market works.',
  },
  {
    q: 'Does Mirevuno AI trade on my account?',
    a: 'No. You review each signal and decide yourself whether to act on it.',
  },
  {
    q: 'Which markets can I trade?',
    a: 'Crypto, forex, stocks and commodities, all from one account.',
  },
  {
    q: 'Is there an app I need to install?',
    a: 'No. Mirevuno AI works in your web browser on any phone, tablet or computer.',
  },
  {
    q: 'What is the minimum amount to start?',
    a: 'You can open an account with $347.',
  },
  {
    q: 'How long does a withdrawal take?',
    a: 'Most withdrawals are completed within 24–48 hours.',
  },
  {
    q: 'Is it possible to lose money?',
    a: 'Yes. All trading involves risk. Only trade with money you can afford to lose.',
  },
]

export const RATING = {
  score: '4.7',
  reviews: 189,
}

// Dedicated FAQs page - original phrasing, modeled on the reference
// site's /faq page (quick answers + full question list).
export const FAQS_PAGE = [
  {
    q: 'What is Mirevuno AI, and how does it work?',
    a: 'Mirevuno AI is an AI-assisted trading platform that operates around the clock - scanning markets, flagging possible opportunities and executing trades automatically according to the settings you select. Run it on autopilot or flip to manual mode at any time.',
  },
  {
    q: 'How does Mirevuno AI protect my funds and data?',
    a: 'Security sits in every layer of the platform. Personal data is safeguarded with recognised encryption and account authentication, and transactions run through established payment providers. Trades, signals and balance changes are displayed clearly, so your account activity is always visible.',
  },
  {
    q: 'Can I withdraw at any time?',
    a: 'Yes - requests can be made whenever you choose, subject to account checks, available funds and your payment provider’s processing rules. Your balance remains visible at all times; processing times vary by provider.',
  },
  {
    q: 'What fees or costs apply?',
    a: 'Fee details appear clearly before you go ahead. Registration costs nothing, though other charges may apply depending on the service or payment method. Starting requires a minimum deposit of $347 - options may include credit cards, bank transfers and PayPal.',
  },
  {
    q: 'Is prior experience required?',
    a: 'No. It suits first-time users and seasoned traders equally. In automated mode the AI takes care of market scanning, signal generation and trade execution based on your settings - or switch to manual whenever you want full control.',
  },
  {
    q: 'Do I have to watch the platform all day?',
    a: 'No. Mirevuno AI can keep analysing live charts, trends and patterns without interruption, cutting the need for constant oversight. The automated system manages activity according to your chosen settings - though a regular glance at your account is still wise.',
  },
  {
    q: 'What markets can I trade?',
    a: 'Mirevuno AI opens up a range of markets, potentially including cryptocurrencies such as Bitcoin and Ethereum, plus forex, shares, commodities, precious metals and CFDs.',
  },
  {
    q: 'How do I reach support?',
    a: 'Reach the support team any time via the Contact Us page, or email support@mirevuno-ai.com directly. We are glad to assist with anything from accounts and deposits to withdrawals and the platform itself.',
  },
]

// About Us page - original phrasing, modeled on the reference /about page.
export const ABOUT_FEATURES = [
  {
    title: 'AI-driven market analysis',
    text: 'Automated analysis and trade-management tools support more confident, better-informed decisions.',
    icon: 'chip',
  },
  {
    title: 'Straightforward account controls',
    text: 'Encryption safeguards and simple account settings help keep your information protected.',
    icon: 'shield',
  },
  {
    title: 'Help whenever you need it',
    text: 'Friendly assistance with account and platform questions, exactly when you need it.',
    icon: 'headset',
  },
]

export const STORY_STEPS = [
  {
    title: 'Getting started',
    text: 'A fintech team set out to make crypto trading easier to understand and handle.',
  },
  {
    title: 'First launch',
    text: 'The platform went live with a hand-picked set of cryptocurrencies and a streamlined account journey.',
  },
  {
    title: 'Building our community',
    text: 'As interest grew, we kept sharpening both the platform and the support experience.',
  },
  {
    title: 'Expanding access',
    text: 'Availability now spans multiple markets, with payment options and security controls varying by region.',
  },
  {
    title: 'Today',
    text: 'Account management, market analysis and automated trade management meet in a single place.',
  },
]

export const VALUES = [
  {
    title: 'Accessibility',
    text: 'Crypto trading tools that are simpler to reach, grasp and manage.',
    icon: 'gauge',
  },
  {
    title: 'Transparency',
    text: 'Clear account controls, honest platform information and uncomplicated user journeys.',
    icon: 'eye',
  },
  {
    title: 'Innovation',
    text: 'AI-supported tools that aid market analysis and the management of trading activity.',
    icon: 'chip',
  },
  {
    title: 'Responsibility',
    text: 'Clear service standards and candid risk communication, so you can trade with your eyes open.',
    icon: 'shield',
  },
]

export const FAQ_QUICK_CARDS = [
  {
    title: 'New to trading?',
    text: 'The AI-powered tools can take selected tasks off your hands automatically - while every setting stays under your control.',
  },
  {
    title: 'Questions about your funds?',
    text: 'Withdraw from your available balance whenever you like - charges and transaction details appear before you confirm.',
  },
  {
    title: 'Unsure what to trade?',
    text: 'Let the AI scan selected markets - Bitcoin, Ethereum, forex, shares and commodities among them - and surface opportunities for you.',
  },
]
