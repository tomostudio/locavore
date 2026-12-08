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

const CURRENT_HREF = "/nxt/blog/night-rooster-guide";
// Dates live in helpers/nxt/guides.js so the hub, the sitemap lastmod and the
// Article schema can't drift apart.
const {
  published: PUBLISH_DATE,
  updated: UPDATED_DATE,
  readTime: READ_TIME,
} = guideByHref(CURRENT_HREF);

// TITLE is the page heading, the card title and the Article headline. The
// Google title (SEO_TITLE) carries the main keyword, "best cocktail bar in
// Ubud", as a question: the awards support the claim but don't prove it.
const TITLE = "Night Rooster: Ubud's Award-Winning Cocktail Bar";
const SEO_TITLE = "Best Cocktail Bar in Ubud? Night Rooster's Awards & Drinks";
const DESCRIPTION =
  "Night Rooster is an award-winning cocktail bar in Ubud by Locavore Group: folklore cocktails, local ingredients and Eccentric Eats, open daily from 17:00.";

// Article hero: feeds the OG / Article-schema image and the in-body figure.
// All photos come from the Night Rooster website.
const HERO_ALT =
  "A Night Rooster cocktail on a wooden table beside a carved rooster and an old framed portrait";
const HERO_IMAGE = "/guides/night-rooster-hero.webp";
const HERO_WIDTH = 1600;
const HERO_HEIGHT = 1067;

const BOOKING_URL =
  "https://revasi.net/bars/nightrooster/availability?utm_source=website&utm_medium=referral&utm_campaign=night-rooster-ubuds-award-winning-cocktail-bar";
// The new Night Rooster website. Its pages 404 until it launches, so check
// they load before this article goes live.
const NR_SITE = "https://thenightrooster.com";
const MENU_URL = `${NR_SITE}/menu`;
const STORY_URL = `${NR_SITE}/about`;

// Same awards, order and links as the Night Rooster website (awardLogos).
const AWARDS = [
  {
    name: "Top 500 Bars",
    year: "2026",
    detail:
      "[CHECK WITH ALEXA: which year and which position? Other sites give 472nd in 2025; the linked page is titled 451–500, 2025]",
    href: "https://www.top500bars.com/copie-de-451-500-2024",
  },
  {
    name: "Tatler Best Indonesia",
    year: "2026",
    detail: "11th of the 20 best bars in Indonesia",
    href: "https://www.tatlerasia.com/dining/drinks/20-bar-terbaik-tatler-best-indonesia-2026-id",
  },
  {
    name: "50 Best Discovery",
    year: "",
    detail: "listed, without a ranking",
    href: "https://www.theworlds50best.com/discovery/Establishments/Indonesia/Bali/Night-Rooster-by-Locavore-NXT.html",
  },
  {
    name: "Tatler Best",
    year: "2025",
    detail: "[CHECK WITH ALEXA: which Tatler Best list in 2025, and which position, if any?]",
    href: "https://www.tatlerasia.com/dining/night-rooster?listId=282",
  },
  {
    name: "Travel + Leisure Asia Tastemakers",
    year: "2025/26",
    detail: "named among the best bars in Indonesia [CHECK WITH ALEXA: position on the list, if it has one]",
    href: "https://www.travelandleisureasia.com/sea/tl-tastemakers/tl-tastemakers-2025-26-these-are-the-best-bars-in-indonesia/",
  },
  {
    name: "Tatler Best Asia 100 Bars",
    year: "2024",
    detail: "one of Tatler's 100 best bars in Asia [CHECK WITH ALEXA: position on the list, if it has one]",
    href: "https://www.tatlerasia.com/dining/night-rooster?listId=282",
  },
];

const FAQS = [
  {
    question: "Where is Night Rooster?",
    answer:
      "Night Rooster is at Jl. Goutama Sel. No.5, Ubud, Kecamatan Ubud, Kabupaten Gianyar, Bali 80571, Indonesia. It is the cocktail bar of the Locavore Group, the family behind Locavore NXT and Nusantara.",
  },
  {
    question: "What time does Night Rooster open?",
    answer:
      "Night Rooster opens every day at 17:00 and stays open until [CHECK WITH ALEXA: closing time]. Tables can be booked online from 17:00.",
  },
  {
    question: "Do you need to book Night Rooster?",
    answer:
      "Walk-ins are welcome, and we usually keep some seats for walk-ins only. Booking is still recommended, especially at weekends, on holidays and during events. You can book online for 1 to 7 guests: seats at the bar for up to 4, and lounge tables for up to 7.",
  },
  {
    question: "What awards has Night Rooster won?",
    answer:
      "Night Rooster is 11th on Tatler Best Indonesia's 2026 list of the 20 best bars in Indonesia. Tatler also named it one of the 100 best bars in Asia in 2024, Travel + Leisure Asia's Tastemakers 2025/26 named it among the best bars in Indonesia, and it is listed on 50 Best Discovery and Top 500 Bars.",
  },
  {
    question: "Does Night Rooster serve food?",
    answer:
      "Yes. Eccentric Eats is Night Rooster's bar food, made by the team behind Locavore NXT to go with the cocktails.",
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

const Caption = ({ children }) => (
  <figcaption className="mt-3 text-sm text-black/60">{children}</figcaption>
);

// A fact still waiting on Alexa, highlighted yellow on the preview. Write each
// marker out in full inside <Mark>, so scripts/check-placeholders.js finds it
// and stops a production build while one is left.
const Mark = ({ children }) => (
  <mark className="bg-yellow-300 text-black px-1 rounded-sm box-decoration-clone">
    {children}
  </mark>
);

const MARKER = /(\[CHECK\s+WITH\s+ALEXA[^\]]*\])/;

// Highlights the markers inside a plain string, such as an FAQ answer.
const highlight = (text) =>
  text
    .split(MARKER)
    .map((part, i) => (i % 2 ? <Mark key={i}>{part}</Mark> : part));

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
    {caption && <Caption>{highlight(caption)}</Caption>}
  </figure>
);

// Two 4:5 portraits side by side at every width, so tall photos don't stack
// into a long column on a phone.
const FigurePair = ({ images, caption }) => (
  <figure className="my-10">
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      {images.map((img) => (
        <Image
          key={img.src}
          src={img.src}
          alt={img.alt}
          width={1000}
          height={1250}
          sizes="(max-width: 800px) 50vw, 400px"
          className="w-full h-auto rounded-2xl"
        />
      ))}
    </div>
    {caption && <Caption>{highlight(caption)}</Caption>}
  </figure>
);

const NightRoosterGuide = ({ homeAPI, settingAPI, footerAPI }) => {
  const router = useRouter();
  const appContext = useAppContext();
  const [home] = homeAPI;
  const [setting] = settingAPI;
  const [footer] = footerAPI;

  const [baseUrl, setBaseUrl] = useState(absoluteUrl(CURRENT_HREF));
  const [snackBar, setSnackBar] = useState(false);

  const article = {
    title: TITLE,
    category: { title: "Drinks" },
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
                By the <span className="font-medium">Night Rooster</span> team
              </p>
              {/* Answer-first lede: carries the main keyword */}
              <P className="text-xl sm:text-2xl leading-snug font-serif">
                Looking for the best cocktail bar in Ubud? Night Rooster is the
                Locavore Group’s cocktail bar on Jl. Goutama, where we turn
                Indonesian folklore into cocktails made with local ingredients.
                Tatler, Travel + Leisure Asia and 50 Best have all put it on
                their lists, and it opens every evening from 17:00.
              </P>

              <Figure
                src={HERO_IMAGE}
                alt={HERO_ALT}
                width={HERO_WIDTH}
                height={HERO_HEIGHT}
                caption="A Night Rooster cocktail beside a carved rooster and an old portrait."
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
                    <strong>Awards:</strong> 11th on Tatler Best Indonesia 2026,
                    Tatler Best Asia 100 Bars 2024, Travel + Leisure Asia
                    Tastemakers 2025/26, and listed on 50 Best Discovery and Top
                    500 Bars.
                  </li>
                  <li>
                    <strong>Cocktails:</strong> signature cocktails built on
                    Indonesian folklore, and classics with house-made twists
                    from IDR 140,000++.
                  </li>
                  <li>
                    <strong>Food:</strong> Eccentric Eats, bar food from the
                    team behind Locavore NXT.
                  </li>
                  <li>
                    <strong>Open:</strong> every day from 17:00 until{" "}
                    <Mark>[CHECK WITH ALEXA: closing time]</Mark>.
                  </li>
                  <li>
                    <strong>Where:</strong> Jl. Goutama Sel. No.5, Ubud, Kecamatan Ubud, Kabupaten Gianyar, Bali 80571, Indonesia.
                  </li>
                  <li>
                    <strong>Booking:</strong> online, for 1 to 7 guests.
                  </li>
                </ul>
              </div>

              <H2>Is Night Rooster the best cocktail bar in Ubud?</H2>
              <P>
                “Best” is a matter of taste, but the people who judge bars for
                a living keep putting Night Rooster on their lists:
              </P>
              <ul className="mt-5 flex flex-col gap-3 text-[1.0625rem] sm:text-lg leading-relaxed list-disc pl-6">
                {AWARDS.map((award) => (
                  <li key={award.name + award.year}>
                    <InlineLink destination={award.href} blank>
                      {award.name}
                      {award.year && ` ${award.year}`}
                    </InlineLink>
                    : {highlight(award.detail)}.
                  </li>
                ))}
              </ul>
              <P className="mt-4">
                <Mark>[CHECK WITH ALEXA: are any awards missing from this list?]</Mark>
              </P>
              <P className="mt-6">
                Tatler singles out how Raka Ambarawan, who leads the bar,
                chooses local botanicals over imported ingredients.
              </P>

              <Figure
                src="/guides/night-rooster-bar.webp"
                alt="The long bar at Night Rooster, a row of stools under low light with bottles glowing on the back bar"
                width={1600}
                height={1067}
                caption="The long bar at Night Rooster."
              />

              <H2>What makes the cocktails at Night Rooster different?</H2>
              <P>
                Every signature cocktail at Night Rooster starts with a story
                from Indonesian folklore: a myth, a spirit or a legend told on
                the islands. We turn it into a drink with regional botanicals,
                foraged ingredients and elixirs we make in house, so you taste
                the story as well as hear it.
              </P>
              <P className="mt-4">
                Ashes is made with Irish whisky, vodka, our own fortified wine,
                burnt tropical fruits, brown sugar, a molasses cracker and
                charred cassia bark, and it arrives beside a smouldering pine
                cone. Mbok Njendul mixes gin with aromatic ginger, rice water,
                hops and citrus seltzer, topped with a rice cracker and aromatic
                ginger powder. Mung Time pairs dark rum with mung bean,
                Kintamani coffee, coconut milk, palm sugar and espresso boba.
              </P>

              <FigurePair
                images={[
                  {
                    src: "/guides/night-rooster-ashes.webp",
                    alt: "The Ashes cocktail in a ridged glass on dark stone, smoke curling from a pine cone beside it",
                  },
                  {
                    src: "/guides/night-rooster-mbok-njendul.webp",
                    alt: "The Mbok Njendul cocktail, a pale drink topped with a rice cracker, on a dark table",
                  },
                ]}
                caption="Ashes, left, and Mbok Njendul."
              />

              <P>
                The classics get the same treatment. On the menu they are called
                The (Unusual) Usual: familiar names, remixed with Indonesian
                botanicals. The Negroni, for example, is made with Four Pillars
                Rare Dry Gin, our house-made sweet vermouth, Campari and
                Kintamani orange peel, at IDR 240,000++. See the{" "}
                <InlineLink destination={MENU_URL} blank>
                  menu on our website
                </InlineLink>{" "}
                for more drinks and their prices.
              </P>

              <FigurePair
                images={[
                  {
                    src: "/guides/night-rooster-signatures.webp",
                    alt: "Signature cocktails on a round wooden table, smoke rising from one of them",
                  },
                  {
                    src: "/guides/night-rooster-classics.webp",
                    alt: "Five classic cocktails on a dark table",
                  },
                ]}
                caption="Signature cocktails, left, and the classics."
              />

              <H2>Who is behind the bar at Night Rooster?</H2>
              <P>
                The bar is led by Head Alchemist Raka Ambarawan. Raka has been
                with Locavore since{" "}
                <Mark>[CHECK WITH ALEXA: which year did Raka join Locavore?]</Mark>,
                back at the original restaurant, and today he runs the drinks
                programme across the whole Locavore Group. Night Rooster is still his own project: he is
                usually trialling ideas with newly foraged botanicals, and if
                you ask what he is working on, he may well pour you a taste.
              </P>
              <P className="mt-4">
                Behind the bar every night is Putu Esytriana, known as Esy. She
                was meant to be a pastry chef, then switched to cocktails and
                made her name on Bali’s competitive bartending circuit. Today
                she leads the cocktail team at Night Rooster, with a chef’s
                discipline.
              </P>

              <FigurePair
                images={[
                  {
                    src: "/guides/night-rooster-raka.webp",
                    alt: "Raka Ambarawan, arms crossed, in front of the back bar at Night Rooster",
                  },
                  {
                    src: "/guides/night-rooster-esy.webp",
                    alt: "Putu Esytriana (Esy) in a green jacket in front of the back bar at Night Rooster",
                  },
                ]}
                caption="Raka Ambarawan, left, and Putu Esytriana (Esy)."
              />

              <H2>What are Night Rooster’s Eccentric Eats?</H2>
              <P>
                Night Rooster serves food too. Eccentric Eats is bar food made
                by the same team behind Locavore NXT: it looks like bar food at
                first glance, but ordinary was never really an option.
              </P>
              <P className="mt-4">
                <Mark>
                  Think oxtail croquettes, rabbit sausage and a toasted beef
                  sandwich, or a cured pumpkin sando, with sour cream and chives
                  on milk bread. On Saturdays the grill comes out for Skewed
                  Tastes: skewers cooked over an open fire. [CHECK WITH ALEXA:
                  these dishes come from Tatler’s 2024 review and our photos.
                  Are they still on the menu? Correct or swap any.]
                </Mark>
              </P>

              <Figure
                src="/guides/night-rooster-eccentric-eats.webp"
                alt="Skewers with a green garnish on a round plate, on a dark table"
                width={1600}
                height={1067}
                caption="Skewers from the Eccentric Eats menu."
              />

              <FigurePair
                images={[
                  {
                    src: "/guides/night-rooster-bar-food.webp",
                    alt: "A small plate of bar food beside a cocktail on a round table in the lounge",
                  },
                  {
                    src: "/guides/night-rooster-sandwich.webp",
                    alt: "A member of the Night Rooster team grinning mid-bite, half a toasted beef sandwich in each hand",
                  },
                ]}
                caption="Eccentric Eats in the lounge, left, and a toasted beef sandwich."
              />

              <H2>Dinner at Locavore NXT, then drinks at Night Rooster</H2>
              <P>
                Night Rooster and Locavore NXT belong to the same family, so
                they fit into one evening. Have the tasting menu at Locavore NXT
                in Lodtunduh, then come into Ubud for a nightcap at Night
                Rooster, which stays open late. The two are about 15 to 20
                minutes apart by car or scooter, depending on traffic, and 10
                minutes at the quickest.
              </P>
              <P className="mt-4">
                Read our{" "}
                <InlineLink destination="/nxt/blog/tasting-menu-guide">
                  guide to the Locavore NXT tasting menu
                </InlineLink>{" "}
                and{" "}
                <InlineLink destination="/nxt/blog/reservation-guide">
                  how to get a reservation at Locavore NXT
                </InlineLink>
                .
              </P>

              <H2>How do you book a table at Night Rooster?</H2>
              <P>
                Book online through our{" "}
                <InlineLink destination={BOOKING_URL} blank>
                  booking page
                </InlineLink>
                . You can book a seat at the bar for 1 to 4 guests, or a table
                in the lounge for 1 to 7. From 4 guests we ask for a credit card
                to hold the booking, but there is no deposit. For a larger
                group, message us on{" "}
                <InlineLink destination="https://wa.me/6281337941987" blank>
                  WhatsApp
                </InlineLink>
                .
              </P>
              <P className="mt-4">
                Night Rooster is open every day from 17:00 until{" "}
                <Mark>[CHECK WITH ALEXA: closing time]</Mark>. Walk-ins are
                welcome, and we usually keep some seats for walk-ins only.
                Booking is still recommended, especially at weekends, on
                holidays and during events.
              </P>
              <P className="mt-4">
                You’ll find us at Jl. Goutama Sel. No.5 in Ubud: look for the
                sign at the entrance. For our story and more about the bar,
                visit{" "}
                <InlineLink destination={STORY_URL} blank>
                  thenightrooster.com
                </InlineLink>
                .
              </P>

              <Figure
                src="/guides/night-rooster-entrance.webp"
                alt="The Night Rooster sign glowing at the entrance at night, with an arrow pointing the way in"
                width={1600}
                height={1067}
                caption="The sign at Night Rooster’s entrance on Jl. Goutama. [CHECK WITH ALEXA AND ADI: replace with an up-to-date photo of the sign, or a different photo entirely]"
              />

              <div className="my-14 flex justify-center">
                <FancyLink
                  blank
                  destination={BOOKING_URL}
                  className="w-fit p-4 text-d-small uppercase text-black font-default tracking-widest transition-all ease-linear hover:bg-black hover:text-white border border-black rounded-xl"
                >
                  Book a table at Night Rooster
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
                      {highlight(faq.answer)}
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

export default NightRoosterGuide;
