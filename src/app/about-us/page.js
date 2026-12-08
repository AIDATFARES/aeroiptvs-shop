import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'AeroIPTVs: The Team Behind the 4K IPTV Service';
const description =
  'AeroIPTVs (also typed Aero IPTVs or Aero IPTV) is the best IPTV subscription for the USA, Canada and Europe, with 50,000+ channels, 200,000+ VOD and 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, setup guides and [policies](/terms-of-service/) are public, so you choose with all the facts in front of you.' },
  { icon: 'devices', title: 'Your own hardware', text: 'The service runs on [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you read only the steps that matter to you.' },
  { icon: 'chat', title: 'Real replies', text: 'Your message reaches a team member who looks at your real setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="The team behind AeroIPTVs"
        lead="AeroIPTVs (also written Aero IPTVs, AeroIPTV or Aero IPTV) is a [4K IPTV service](/features/) for people who want live TV, sport and films without a cable contract, a satellite dish or technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/ar-world-reel.webp" alt="Illustration of a globe connecting the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What you get</h2>
            <p>
              Live channels and a VOD library arrive over your internet connection, in up to 4K. You add a player app to a <Link href="/devices/">device you already own</Link>, type in the login we send, and the line-up appears sorted by type and country.
            </p>
            <h2>How the name is spelled</h2>
            <p>
              The name comes from “aero”, something light and open, plus IPTV. People type it as AeroIPTVs, Aero IPTVs, AeroIPTV or Aero IPTV, and any of those should lead here. We keep <Link href="/pricing/">plans easy to read</Link>, offer a <Link href="/free-trial/">free trial</Link> before you commit and explain every step in plain words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="AeroIPTVs in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="What we promise customers" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for three home regions</h2>
          <p>
            Our viewers live in the USA, Canada and Europe, so national and local channels from those regions sit alongside packages from the rest of the world. Looking for something specific? See the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>For people who want to sell it on</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller programme</Link>, which gives a personal panel and credit packs that cost less per credit as they get bigger.
          </p>
          <h2>Respect for content owners</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Say hello to the AeroIPTVs team" text="Message us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
