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

const CURRENT_HREF = "/nxt/blog/lunch-in-ubud-guide";
// Dates live in helpers/nxt/guides.js so the hub, the sitemap lastmod and the
// Article schema can't drift apart.
const {
  published: PUBLISH_DATE,
  updated: UPDATED_DATE,
  readTime: READ_TIME,
} = guideByHref(CURRENT_HREF);

const TITLE = "Lunch in Ubud at Locavore NXT: What to Expect";
const SEO_TITLE = "Lunch in Ubud: The Tasting Menu at Locavore NXT";
const DESCRIPTION =
  "Make lunch in Ubud the main event: 14 courses at Locavore NXT, Thursday to Saturday from 12:00. The price, how long it takes and how to book.";

// Article hero — feeds the OG / Article-schema image and the in-body figure.
const HERO_ALT =
  "Locavore NXT, a low building with tall glass walls, across bright green rice fields with palm trees behind it";
const HERO_IMAGE = "/guides/nxt-rice-fields.webp";
const HERO_WIDTH = 2000;
const HERO_HEIGHT = 1125;

// Lunch in Revasi, checked 27 December 2026: Thursday to Saturday, 12:00 to
// 13:30, 1 to 8 guests online, 3.5 hours, IDR 2,400,000 per guest (the same as
// dinner) plus 10% service and 11% tax, with a card to secure the table.
// Change the article when those settings change.
const BOOKING_URL =
  "https://revasi.net/restaurants/locavorenxt/availability?utm_source=website&utm_medium=referral&utm_campaign=lunch-in-ubud-at-locavore-nxt";
const WHATSAPP_URL = "https://wa.me/6282144956226";

const FAQS = [
  {
    question: "Which days is Locavore NXT open for lunch?",
    answer:
      "Thursday, Friday and Saturday, with seatings from 12:00 to 13:30. Dinner runs from Monday to Saturday.",
  },
  {
    question: "Is there a shorter or à la carte lunch menu?",
    answer:
      "No. Lunch is the same set tasting menu as dinner, 14 courses for the whole table, and there is no à la carte.",
  },
  {
    question: "Can children come for lunch?",
    answer:
      "Children over 10 are welcome at the tasting menu, if you think a meal of several hours suits them.",
  },
  {
    question: "Can you walk in for lunch?",
    answer:
      "Sometimes, depending on availability. Message our team on WhatsApp or by email first. Booking ahead is the only way to be sure of a table.",
  },
  {
    question: "Can Locavore NXT cater for dietary needs at lunch?",
    answer:
      "With advance notice, yes. Add allergies and dietary needs when you book, because the menu is planned ahead for the whole table. Our kitchen already cooks without dairy or wheat and with little animal protein.",
  },
];

const LUNCH_DINNER = [
  ["Days", "Thursday to Saturday", "Monday to Saturday"],
  ["First seating", "12:00", "17:30"],
  ["Menu", "The Source 2.0, 14 courses", "The Source 2.0, 14 courses"],
  ["Price per person", "IDR 2,400,000++", "IDR 2,400,000++"],
  ["Time at the table", "3 to 3.5 hours", "3 to 3.5 hours"],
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

const LunchInUbudGuide = ({ homeAPI, settingAPI, footerAPI }) => {
  const router = useRouter();
  const appContext = useAppContext();
  const [home] = homeAPI;
  const [setting] = settingAPI;
  const [footer] = footerAPI;

  const [baseUrl, setBaseUrl] = useState(absoluteUrl(CURRENT_HREF));
  const [snackBar, setSnackBar] = useState(false);

  const article = {
    title: TITLE,
    category: { title: "Food" },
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
                Some lunches in Ubud are a quick stop between two plans. Lunch
                at Locavore NXT is the plan: 14 courses over three to three and
                a half hours, made only with Indonesian ingredients. We serve it
                from Thursday to Saturday, with seatings from 12:00 to 13:30, at
                IDR 2,400,000++ per person.
              </P>

              <Figure
                src={HERO_IMAGE}
                alt={HERO_ALT}
                width={HERO_WIDTH}
                height={HERO_HEIGHT}
                caption="Locavore NXT in Lodtunduh, just south of Ubud, seen across the rice fields."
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
                    <strong>When:</strong> Thursday to Saturday, seatings from
                    12:00 to 13:30.
                  </li>
                  <li>
                    <strong>The menu:</strong> The Source 2.0, our set tasting
                    menu of 14 courses. It is the same menu as at dinner.
                  </li>
                  <li>
                    <strong>Price:</strong> IDR 2,400,000++ per person, with
                    optional Creative Beverage Pairings from IDR 750,000++.
                  </li>
                  <li>
                    <strong>How long:</strong> about 3 to 3.5 hours, or faster
                    if you ask our reservations team.
                  </li>
                  <li>
                    <strong>Where:</strong> Lodtunduh, just south of Ubud.
                  </li>
                  <li>
                    <strong>Booking:</strong> online, with a credit card to
                    secure the table.
                  </li>
                </ul>
              </div>

              <H2>Why have lunch at Locavore NXT?</H2>
              <P>
                If you want a quick bite between a temple and a swim, Ubud has
                plenty of places for that. Come to us when you want lunch to be
                the thing you remember about the day.
              </P>
              <ul className="list-disc pl-6 mt-5 flex flex-col gap-3 text-[1.0625rem] sm:text-lg leading-relaxed marker:opacity-40">
                <li>
                  <strong>You get an exclusive rice field view.</strong> Tall
                  glass walls look straight out over lush green rice fields, a
                  view you only get from a table at NXT. Lunch is the time to
                  have it: at dinner it is dark outside for most of the meal.
                </li>
                <li>
                  <strong>You get the whole menu.</strong> Lunch isn’t a
                  shorter version. It is all 14 courses, cooked in the open
                  kitchen in the middle of the room.
                </li>
                <li>
                  <strong>Your evening stays free.</strong> Sit down at 12:00
                  and you are done around 15:30, with time to rest before the
                  evening.
                </li>
              </ul>

              <Figure
                src="/guides/nxt-dining-room-wide.webp"
                alt="The dining room at Locavore NXT, with wooden tables around an open kitchen, a curved concrete ceiling and tall glass walls"
                width={2000}
                height={1094}
                caption="The dining room and open kitchen, here in the evening."
              />

              <H2>What do you eat at lunch?</H2>
              <P>
                You eat The Source 2.0, our current tasting menu. It is built
                from what grows in the NXT gardens and our Rooftop Food Forest,
                what our foraging team finds across the island, and what local
                farmers and foragers bring us from around Indonesia.
              </P>
              <P className="mt-4">
                The kitchen keeps to a few firm rules: no imports, no dairy, no
                wheat, less animal protein, and as close to zero waste as we can
                get. One of the courses is the whole banana ‘tree’, which shows
                what those rules look like on a plate.
              </P>

              <Figure
                src="/guides/whole-banana-tree.webp"
                alt="The whole banana ‘tree’, a course from The Source 2.0 tasting menu, in a yellow and black ceramic bowl"
                width={1600}
                height={1067}
                caption="The whole banana ‘tree’, one of the 14 courses on The Source 2.0."
              />

              <P>
                You can add a Creative Beverage Pairing, made with the same
                local, foraged and fermented ingredients as the food. It comes
                with alcohol, or in a non-alcoholic (or very low-ABV) version,
                a good choice if you have plans later in the day. Prefer wine?
                The Wine Pairing is a curated selection of earth-friendly wines:
                natural, biodynamic, organically grown or sustainably farmed.
                Our{" "}
                <InlineLink destination="/nxt/blog/tasting-menu-guide">
                  guide to the tasting menu
                </InlineLink>{" "}
                tells you more about the courses and the pairings.
              </P>

              <H2>Is lunch different from dinner?</H2>
              <P>
                The menu, the price and the length are the same. What changes is
                the light, the days and the rest of your day:
              </P>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-[1.0625rem] leading-relaxed border-y border-black/15">
                  <thead>
                    <tr className="border-b border-black/15">
                      <th className="py-3 pr-4">
                        <span className="sr-only">What to compare</span>
                      </th>
                      <th scope="col" className="py-3 pr-4 font-bold">
                        Lunch
                      </th>
                      <th scope="col" className="py-3 font-bold">
                        Dinner
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/15">
                    {LUNCH_DINNER.map(([label, lunch, dinner]) => (
                      <tr key={label}>
                        <th
                          scope="row"
                          className="py-3 pr-4 font-bold align-top"
                        >
                          {label}
                        </th>
                        <td className="py-3 pr-4 align-top">{lunch}</td>
                        <td className="py-3 align-top">{dinner}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <P className="mt-5">
                Choose lunch if you like daylight and a free evening. Choose
                dinner if you are here earlier in the week, or if you want to{" "}
                <InlineLink destination="/nxt/blog/foraging-experience-guide">
                  go foraging with us
                </InlineLink>{" "}
                on the same day, because that morning ends with its own lunch in
                the jungle.
              </P>

              <H2>How much does lunch at Locavore NXT cost?</H2>
              <P>
                The tasting menu is IDR 2,400,000++ per person. A Creative
                Beverage Pairing is IDR 950,000++ with alcohol or IDR 750,000++
                without, and the Wine Pairing is IDR 1,800,000++. The ‘++’ means that 10% service and 11% tax are added
                on top. Any other drinks go on your bill at the end of the meal.
              </P>

              <H2>How do you plan a day around lunch?</H2>
              <P>
                Keep the morning light and the afternoon open. Have a small
                breakfast, because 14 courses are on their way, and don’t book
                anything before 17:00 if you take the last seating at 13:30.
              </P>
              <P className="mt-4">
                Most guests come by car or scooter, often with a driver.
                Lodtunduh is quieter than the centre of Ubud, but leave extra
                time for traffic. Running late? Let us know, and our team will
                do their best to adjust to you. Drivers have their own waiting
                area on site.
              </P>
              <P className="mt-4">
                There is no formal dress code. Wear what you like, just
                not beachwear. And if you still have energy in
                the evening, go for a cocktail at{" "}
                <InlineLink destination="/nxt/blog/night-rooster-guide">
                  Night Rooster
                </InlineLink>
                , our bar in Ubud.
              </P>

              <H2>Can lunch be faster?</H2>
              <P>
                Yes. If you have less time, you can ask for a faster seating, at
                lunch and at dinner. Tell our reservations team before you come,
                on{" "}
                <InlineLink destination={WHATSAPP_URL} blank>
                  WhatsApp
                </InlineLink>{" "}
                or by email, so the kitchen can plan for it.
              </P>

              <H2>How do you book lunch?</H2>
              <ol className="list-decimal pl-6 mt-5 flex flex-col gap-3 text-[1.0625rem] sm:text-lg leading-relaxed marker:opacity-50">
                <li>
                  <strong>Pick a Thursday, Friday or Saturday.</strong> Open our{" "}
                  <InlineLink destination={BOOKING_URL} blank>
                    booking page
                  </InlineLink>
                  , choose your date and the number of guests, up to 8 online.
                </li>
                <li>
                  <strong>Choose Lunch and a time.</strong> Seatings run from
                  12:00 to 13:30.
                </li>
                <li>
                  <strong>Tell us what we should know.</strong> Add allergies,
                  dietary needs or a celebration, so the kitchen can plan ahead.
                </li>
                <li>
                  <strong>Confirm with a credit card.</strong> The card secures
                  your table. You pay for the menu after your meal.
                </li>
              </ol>
              <P className="mt-5">
                With more than 8 guests, message our team on{" "}
                <InlineLink destination={WHATSAPP_URL} blank>
                  WhatsApp
                </InlineLink>{" "}
                or email{" "}
                <InlineLink destination="mailto:reservations@locavorenxt.com">
                  reservations@locavorenxt.com
                </InlineLink>
                . For more on booking and how to find us, read{" "}
                <InlineLink destination="/nxt/blog/reservation-guide">
                  how to get a reservation at Locavore NXT
                </InlineLink>
                .
              </P>

              <div className="my-14 flex justify-center">
                <FancyLink
                  blank
                  destination={BOOKING_URL}
                  className="w-fit p-4 text-d-small uppercase text-black font-default tracking-widest transition-all ease-linear hover:bg-black hover:text-white border border-black rounded-xl"
                >
                  Book lunch at Locavore NXT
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

export default LunchInUbudGuide;
