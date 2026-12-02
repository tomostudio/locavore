import Layout from "@/components/modules/layout";
import SEO from "@/components/utils/seo";
import Image from "next/image";
import {
  FAQPageSchema,
  ArticleSchema,
} from "@/components/utils/structuredData";
import { absoluteUrl } from "@/helpers/seo/siteConfig";
import client from "@/helpers/sanity/client";
import { useAppContext } from "context/state";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Container from "@/components/modules/container";
import HeaderGap from "@/components/modules/headerGap";
import OpeningArticle from "@/components/modules/editorial/openingArticle";
import StickyButton from "@/components/modules/stickyButton";
import FancyLink from "@/components/utils/fancyLink";
import Arrow from "@/components/utils/arrow";
import NextArticle from "@/components/modules/editorial/nextArticle";
import Footer from "@/components/modules/footer";
import { HUB_HREF, guideByHref, nextLiveGuide } from "@/helpers/nxt/guides";

const CURRENT_HREF = "/nxt/blog/christmas-new-year-guide";
// Dates live in helpers/nxt/guides.js so the hub, the sitemap lastmod and the
// Article schema can't drift apart.
const {
  published: PUBLISH_DATE,
  updated: UPDATED_DATE,
  readTime: READ_TIME,
} = guideByHref(CURRENT_HREF);

const TITLE = "Christmas Dinner in Bali: Christmas & New Year at Locavore NXT";
const DESCRIPTION =
  "Christmas dinner in Bali at Locavore NXT: open for lunch and dinner on 24, 25 and 31 December and 1 January, with fireworks on New Year's Eve.";

// Article hero — feeds the OG / Article-schema image and the in-body figure.
// The aerial is 1600×900, not the 1600×1067 the other guides use.
const HERO_ALT =
  "Aerial view of Locavore NXT in Lodtunduh, Ubud, with The Wood Rooms cabins among the trees";
const HERO_IMAGE = "/guides/nxt-aerial.webp";
const HERO_WIDTH = 1600;
const HERO_HEIGHT = 900;

const BOOKING_URL =
  "https://revasi.net/restaurants/locavorenxt/availability?utm_source=website&utm_medium=referral&utm_campaign=christmas-dinner-in-bali-christmas-new-year-at-locavore-nxt";

// Copy still to be confirmed with Alexa (DEV-99). It renders highlighted so it
// can't be missed in review. Before this goes live, search this file for
// "ALEXA": no usage may remain. Keep unconfirmed facts out of FAQS, TITLE and
// DESCRIPTION, which feed the structured data and search snippets.
const Tbc = ({ children }) => (
  <mark className="bg-yellow-200 px-1 rounded">[ALEXA: {children}]</mark>
);

const FAQS = [
  {
    question: "Is Locavore NXT open on Christmas Day?",
    answer:
      "Yes. Locavore NXT is open for lunch and dinner on Christmas Day, and also on Christmas Eve, New Year's Eve and New Year's Day. The holidays are Bali's busiest season, so book as soon as your plans are set.",
  },
  {
    question: "Are the New Year's Eve fireworks included at Locavore NXT?",
    answer:
      "Yes. The fireworks celebration on New Year's Eve is included for every dinner guest, at no extra cost.",
  },
  {
    question: "Can you stay overnight at Locavore NXT over Christmas or New Year?",
    answer:
      "Yes, at The Wood Rooms, our three cabins on site. They are booked as part of the Full NXT Experience: dinner at Locavore NXT, a night in a cabin, a backstage tour with the chefs and breakfast the next morning at the Canteen. It is IDR 5,500,000++ for one guest or IDR 8,000,000++ for two.",
  },
  {
    question: "Can Locavore NXT cater for dietary needs over the holidays?",
    answer:
      "With advance notice, yes. Add allergies and dietary needs when you book, because the menu is planned ahead for the whole table. Our kitchen already cooks without dairy or wheat and with little animal protein.",
  },
  {
    question: "Where is Locavore NXT?",
    answer:
      "Locavore NXT is at Jl. A.A. Gede Rai, Gang Pura Panti Bija, in Lodtunduh, Ubud. Traffic in Bali is heavier over the holidays, so leave extra time to get here.",
  },
];

const H2 = ({ children }) => (
  <h2 className="font-default font-bold text-3xl sm:text-4xl mt-16 mb-5 first:mt-0">
    {children}
  </h2>
);

const P = ({ children, className = "" }) => (
  <p className={`text-[1.0625rem] sm:text-lg leading-relaxed ${className}`}>
    {children}
  </p>
);

const InlineLink = ({ destination, blank, children }) => (
  <FancyLink
    destination={destination}
    blank={blank}
    className="underline hover:opacity-60 transition-opacity"
  >
    {children}
  </FancyLink>
);

// Responsive article figure: full-column WebP with an optional caption.
const Figure = ({ src, alt, width, height, caption }) => (
  <figure className="my-10">
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(max-width: 800px) 100vw, 800px"
      className="w-full h-auto rounded-2xl"
    />
    {caption && (
      <figcaption className="mt-3 text-sm opacity-60">{caption}</figcaption>
    )}
  </figure>
);

const ChristmasNewYearGuide = ({ homeAPI, settingAPI, footerAPI }) => {
  const router = useRouter();
  const appContext = useAppContext();
  const [home] = homeAPI;
  const [setting] = settingAPI;
  const [footer] = footerAPI;

  const [baseUrl, setBaseUrl] = useState(absoluteUrl(CURRENT_HREF));
  const [snackBar, setSnackBar] = useState(false);

  const article = {
    title: TITLE,
    category: { title: "Occasions" },
    date: PUBLISH_DATE,
    description: [],
    show_article: false,
  };

  const next = nextLiveGuide(CURRENT_HREF);

  useEffect(() => {
    window.scroll(0, 0);
    setBaseUrl(window.location.href);
    appContext.setHeader({ headerStyle: "default" });
    return () => {
      appContext.setHeader({ headerStyle: "default" });
    };
  }, []);

  return (
    <Layout>
      <SEO
        title={TITLE}
        pagelink={router.pathname}
        type="article"
        image={{
          url: absoluteUrl(HERO_IMAGE),
          alt: HERO_ALT,
          width: HERO_WIDTH,
          height: HERO_HEIGHT,
        }}
        inputSEO={{ seo_description: DESCRIPTION }}
        defaultSEO={typeof home !== "undefined" && home.seo}
        webTitle={typeof setting !== "undefined" && setting.webTitle}
      />
      <FAQPageSchema faqs={FAQS} />
      <ArticleSchema
        headline={article.title}
        description={DESCRIPTION}
        url={absoluteUrl(router.pathname)}
        image={absoluteUrl(HERO_IMAGE)}
        datePublished={PUBLISH_DATE}
        dateModified={UPDATED_DATE}
        section={article.category.title}
      />

      <div className="relative z-10 bg-white text-black flow-root">
        <HeaderGap />

        <OpeningArticle
          general={setting}
          article={article}
          baseUrl={baseUrl}
          snackBar={snackBar}
          setSnackBar={setSnackBar}
          readTime={READ_TIME}
          updated={UPDATED_DATE}
          categoryHref={HUB_HREF}
          fullDate
        />

        <section className="mt-10 w-full h-full">
          <Container className="max-md:px-6">
            <article className="max-w-[800px] w-full mx-auto text-black">
              {/* Byline — visible author for E-E-A-T */}
              <p className="text-sm opacity-60 mb-8">
                By the <span className="font-medium">Locavore NXT</span> team
              </p>
              {/* Answer-first lede: carries the main keyword */}
              <P className="text-xl sm:text-2xl leading-snug font-serif">
                For Christmas dinner in Bali, Locavore NXT in Lodtunduh, Ubud is
                open for lunch and dinner on Christmas Eve, Christmas Day, New
                Year’s Eve and New Year’s Day. On New Year’s Eve, every dinner
                guest stays for our fireworks celebration. And if you’d rather
                not travel home after, our three cabins at The Wood Rooms let
                you spend the night on site.
              </P>

              <Figure
                src={HERO_IMAGE}
                alt={HERO_ALT}
                width={HERO_WIDTH}
                height={HERO_HEIGHT}
                caption="Locavore NXT in Lodtunduh, with The Wood Rooms cabins among replanted forest."
              />

              <div className="my-12 border border-black/20 rounded-2xl p-6 sm:p-8">
                <span className="font-serif italic text-[20px] sm:text-[24px] flex items-center">
                  <Arrow
                    position="right"
                    fill="black"
                    sizeLeftRight="14"
                    className="mr-3"
                  />
                  At a glance
                </span>
                <ul className="mt-5 flex flex-col gap-3 text-[1.0625rem] leading-relaxed">
                  <li>
                    <strong>Open:</strong> lunch and dinner on Thursday 24
                    December, Friday 25 December, Thursday 31 December and
                    Friday 1 January.
                  </li>
                  <li>
                    <strong>The menu:</strong>{" "}
                    <Tbc>
                      festive menu over the holidays, or The Source 2.0 at IDR
                      2,250,000++ per person?
                    </Tbc>
                  </li>
                  <li>
                    <strong>New Year’s Eve:</strong> a fireworks celebration,
                    included for every dinner guest.
                  </li>
                  <li>
                    <strong>Stay the night:</strong> the Full NXT Experience at
                    The Wood Rooms, IDR 5,500,000++ for one or IDR 8,000,000++
                    for two.
                  </li>
                  <li>
                    <strong>Booking:</strong> online, with a credit card to
                    secure the table. Book early: the holidays are Bali’s
                    busiest season.
                  </li>
                </ul>
              </div>

              <H2>Is Locavore NXT open over Christmas and New Year?</H2>
              <P>
                Yes. We’re open on Christmas Eve, Christmas Day, New Year’s Eve
                and New Year’s Day, for both lunch and dinner. This year
                Christmas Eve and New Year’s Eve fall on a Thursday, and
                Christmas Day and New Year’s Day on a Friday.
              </P>
              <P className="mt-4">
                Lunch seatings start at 12:00 and dinner seatings from 17:30.
                The booking page shows the times on each date. The holidays are
                Bali’s busiest season, so book as soon as your plans are set.
              </P>

              <H2>Christmas dinner in Bali: what’s on the menu at NXT?</H2>
              <P>
                <Tbc>
                  Is there a festive menu over Christmas and New Year, or do we
                  serve The Source 2.0? If festive: its name, number of courses,
                  price, and on which dates it runs.
                </Tbc>
              </P>
              <P className="mt-4">
                Our current tasting menu, The Source 2.0, is 14 courses at IDR
                2,250,000++ per person, with optional Creative Beverage Pairings
                from IDR 750,000++. Everything on it grows in Indonesia: no
                imports, no dairy, no wheat and little animal protein. Everyone
                at the table eats the same menu, and it takes about three to
                three and a half hours, so Christmas dinner here is the whole
                evening.
              </P>
              <P className="mt-4">
                For the full picture of courses, pairings and price, see our{" "}
                <InlineLink destination="/nxt/blog/tasting-menu-guide">
                  guide to the Locavore NXT tasting menu
                </InlineLink>
                .
              </P>

              <H2>Can you have Christmas lunch in Bali at Locavore NXT?</H2>
              <P>
                Yes. Lunch runs from Thursday to Saturday, so there is a lunch
                service on Christmas Eve and Christmas Day, and again on New
                Year’s Eve and New Year’s Day. Lunch seatings run from 12:00 to
                13:30.
              </P>
              <P className="mt-4">
                On a normal day, lunch and dinner serve the same tasting menu,
                and lunch takes just as long. Plan on a long Christmas lunch and
                a quiet evening after.
              </P>

              <H2>Can you stay the night at The Wood Rooms?</H2>
              <P>
                Yes. The Wood Rooms are our three cabins on site, next to the
                restaurant, in a small wild, wooded area we created with a
                reforestry foundation. You book them as part of the{" "}
                <strong>Full NXT Experience</strong>: dinner at Locavore NXT, a
                night in one of the cabins, a backstage tour with the chefs,
                and breakfast the next morning at the Canteen.
              </P>
              <P className="mt-4">
                The Full NXT Experience is IDR 5,500,000++ for one guest or IDR
                8,000,000++ for two. With only three cabins, the holiday nights
                go first. A cabin after New Year’s Eve dinner means no drive
                home after the fireworks.
              </P>
              <P className="mt-4">
                Read more about{" "}
                <InlineLink destination="/nxt/features/the-wood-rooms">
                  The Wood Rooms
                </InlineLink>
                .
              </P>

              <H2>What happens on New Year’s Eve at Locavore NXT?</H2>
              <P>
                New Year’s Eve at NXT is a long dinner with a fireworks
                celebration, and the fireworks are included for every dinner
                guest. It’s a seated dinner rather than a party.
              </P>
              <P className="mt-4">
                <Tbc>
                  What time are the fireworks, and where do guests watch them?
                  Anything else special about the evening?
                </Tbc>
              </P>

              <H2>How do you book Christmas or New Year at Locavore NXT?</H2>
              <P>
                Book online through our{" "}
                <InlineLink destination={BOOKING_URL} blank>
                  booking page
                </InlineLink>
                . Choose the date, lunch or dinner, and the number of guests,
                then add a credit card to secure the table. To stay at The Wood
                Rooms, choose the Full NXT Experience on the same page.
              </P>
              <P className="mt-4">
                Tell us about allergies, dietary needs or a celebration when you
                book, so the kitchen can plan ahead. For larger groups, message
                our team on WhatsApp at{" "}
                <InlineLink destination="https://wa.me/6282144956226" blank>
                  +62 821-4495-6226
                </InlineLink>{" "}
                or email{" "}
                <InlineLink destination="mailto:reservations@locavorenxt.com">
                  reservations@locavorenxt.com
                </InlineLink>
                .
              </P>
              <P className="mt-4">
                For every step, and how to find us in Lodtunduh, see our{" "}
                <InlineLink destination="/nxt/blog/reservation-guide">
                  guide to getting a reservation at Locavore NXT
                </InlineLink>{" "}
                and the{" "}
                <InlineLink destination="/nxt/visit">visit page</InlineLink>.
              </P>

              <div className="my-14 flex justify-center">
                <FancyLink
                  blank
                  destination={BOOKING_URL}
                  className="w-fit p-4 text-d-small uppercase text-black font-default tracking-widest transition-all ease-linear hover:bg-black hover:text-white border border-black rounded-xl"
                >
                  Book Christmas or New Year at Locavore NXT
                </FancyLink>
              </div>

              <H2>Frequently asked questions</H2>
              <div className="mt-4 flex flex-col divide-y divide-black/15 border-y border-black/15">
                {FAQS.map((faq, i) => (
                  <div key={i} className="py-6">
                    <h3 className="font-default font-bold text-lg sm:text-xl">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-[1.0625rem] leading-relaxed opacity-80">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </Container>
        </section>

        <NextArticle
          articleTitle={next ? "Next Article" : "More Articles"}
          destination={next ? next.href : HUB_HREF}
          title={next ? next.title : "Explore the NXT blog"}
          category={next ? next.category : "Blog"}
          timeRead={next ? next.readTime : "Browse"}
          thumbnail={next ? next.thumbnail : "/nxt2/visit/hero.png"}
          alt={next ? next.title : "Explore the NXT blog"}
          bgColor="#CF7D57"
          border={true}
        />

        <StickyButton destination="/nxt/blog" arrow="left">
          The NXT Blog
        </StickyButton>
      </div>

      <Footer footer={footer} mailchimp={setting.mailchimpID} />
    </Layout>
  );
};

export async function getStaticProps() {
  const homeAPI = await client.fetch(`*[_type == "homeNxt"]`);
  const settingAPI = await client.fetch(`*[_type == "settings"]`);
  const footerAPI = await client.fetch(`*[_type == "footer"]`);
  const headerAPI = await client.fetch(`*[_type == "header"]`);
  const familyListAPI = await client.fetch(
    `*[_type == "family_list"] | order(order asc)`,
  );
  return {
    props: { homeAPI, settingAPI, footerAPI, headerAPI, familyListAPI },
  };
}

export default ChristmasNewYearGuide;
