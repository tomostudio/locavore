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

// Alexa's title is the page heading, the card title and the Article headline.
// The Google title (SEO_TITLE) carries the main keyword, "Christmas dinner in
// Bali", which Alexa's title doesn't.
const TITLE = "Christmas & New Year at Locavore NXT in Ubud, Bali";
const SEO_TITLE = "Christmas Dinner in Bali & New Year at Locavore NXT";
const DESCRIPTION =
  "Christmas dinner in Bali at Locavore NXT in Ubud: open for lunch and dinner on 24, 25 and 31 December and 1 January, with a night at The Wood Rooms.";

// Article hero — feeds the OG / Article-schema image and the in-body figure.
// The aerial is 1600×900, not the 1600×1067 the other guides use.
const HERO_ALT =
  "Aerial view of Locavore NXT in Lodtunduh, Ubud, with The Wood Rooms cabins among the trees";
const HERO_IMAGE = "/guides/nxt-aerial.webp";
const HERO_WIDTH = 1600;
const HERO_HEIGHT = 900;

const BOOKING_URL =
  "https://revasi.net/restaurants/locavorenxt/availability?utm_source=website&utm_medium=referral&utm_campaign=christmas-new-year-at-locavore-nxt-in-ubud-bali";

const FAQS = [
  {
    question: "Is Locavore NXT open on Christmas Day?",
    answer:
      "Yes. Locavore NXT is open for lunch and dinner on Christmas Day, and also on Christmas Eve, New Year's Eve and New Year's Day. Lunch seatings run from 12:00 to 13:30 and dinner seatings from 17:30 to 20:30. The holidays are Bali's busiest season, so book as soon as your plans are set.",
  },
  {
    question: "Can you stay overnight at Locavore NXT over Christmas or New Year?",
    answer:
      "Yes, at The Wood Rooms, our on-site cabins are located at a reforested area. They are booked as part of the Full NXT Experience, with dinner at Locavore NXT, an overnight stay, a backstage tour with the chefs and breakfast the next morning at the Canteen with a menu by Chefs Eelke or Ray. It is IDR 5,550,000++ for one guest or IDR 8,100,000++ for two.",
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
        title={SEO_TITLE}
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
                Looking for Christmas dinner in Bali or a New Year celebration?
                Locavore NXT, in Lodtunduh just south of Ubud, is open for lunch
                and dinner on Christmas Eve, Christmas Day, New Year’s Eve and
                New Year’s Day. And if you’d rather not travel back afterwards,
                one of the three cabins at The Wood Rooms lets you stay the
                night on-site.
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
                    <strong>Open:</strong> lunch (seatings 12:00 to 13:30) and
                    dinner (seatings 17:30 to 20:30) on 24th to 25th December
                    and 31st December to 1st January 2027.
                  </li>
                  <li>
                    <strong>The menu:</strong> Locavore NXT serves The Source
                    2.0 tasting menu at IDR 2,250,000++ per person.
                  </li>
                  <li>
                    <strong>Stay the night:</strong> the Full NXT Experience
                    includes the tasting menu at dinner, a night in one of the
                    cabins at The Wood Rooms, a backstage tour with the chefs
                    and breakfast at the Canteen the next morning. IDR
                    5,550,000++ for one or IDR 8,100,000++ for two.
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
                and New Year’s Day, for both lunch and dinner.
              </P>
              <P className="mt-4">
                Lunch seatings start at 12:00, with the latest at 13:30. Dinner
                seatings start at 17:30, with the latest at 20:30. The booking
                page shows the available times on each date. The
                holidays are Bali’s busiest season, so we recommend booking as
                soon as your plans are set.
              </P>

              <H2>Christmas dinner in Bali: what’s on the menu at Locavore NXT?</H2>
              <P>
                Our current tasting menu, The Source 2.0, is 14 courses at IDR
                2,250,000++ per person, with optional Creative Beverage Pairings
                starting from IDR 750,000++.
              </P>
              <P className="mt-4">
                The menu is made with Indonesian ingredients only, with no
                imports, no dairy, no wheat and using little animal protein. The
                whole tasting menu experience takes about three to three and a
                half hours.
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
                Year’s Eve and New Year’s Day. Lunch seatings open from 12:00 to
                13:30. Lunch and dinner serve the same tasting menu, with the
                same duration length.
              </P>

              <H2>Can you stay the night at The Wood Rooms during Christmas?</H2>
              <P>
                Yes. The Wood Rooms are our three cabins on-site, next to the
                restaurant, in a small wild, wooded area we created with a
                reforestation foundation. You book them as part of the{" "}
                <strong>Full NXT Experience</strong>: dinner at Locavore NXT, a
                night in one of the cabins, a backstage tour with the chefs and
                breakfast the next morning at the Canteen restaurant with a
                special menu by Chefs Eelke or Ray.
              </P>
              <P className="mt-4">
                The Full NXT Experience is IDR 5,550,000++ for one guest or IDR
                8,100,000++ for two. With only three cabins available, you can
                book ahead to be sure of the availability.
              </P>
              <P className="mt-4">
                <InlineLink destination="/nxt/features/the-wood-rooms">
                  Read more about The Wood Rooms
                </InlineLink>
                .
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
                  Book your experience at Locavore NXT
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
