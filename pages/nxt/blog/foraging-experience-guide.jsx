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

const CURRENT_HREF = "/nxt/blog/foraging-experience-guide";
// Dates live in helpers/nxt/guides.js so the hub, the sitemap lastmod and the
// Article schema can't drift apart.
const {
  published: PUBLISH_DATE,
  updated: UPDATED_DATE,
  readTime: READ_TIME,
} = guideByHref(CURRENT_HREF);

// Hardly anyone searches "foraging in Bali", so the titles carry the terms
// people do search ("foraging experience", "foraging tour") next to Bali.
const TITLE = "A Foraging Experience in Bali with Locavore NXT";
const SEO_TITLE = "Foraging Experience in Bali: A Morning with Locavore NXT";
const DESCRIPTION =
  "Join Locavore NXT's forager for a morning in the Payangan jungle near Ubud, with breakfast and a Balinese lunch. IDR 1,250,000++ per person.";

// Article hero: feeds the OG / Article-schema image and the in-body figure.
// All photos are cut from the full-size originals of Into the Wild: Liquid
// Basecamp, except Pak Agung with Boss, which is from our "Boss In The Wild"
// story and only exists at 800x1000.
const HERO_ALT =
  "A forager holding freshly picked leaves and laughing with a small group, in front of a tall flowering shrub";
const HERO_IMAGE = "/guides/foraging-hero.webp";
const HERO_WIDTH = 2400;
const HERO_HEIGHT = 1600;

// Foraging is an upgrade on a lunch or dinner booking in Revasi: Monday to
// Saturday, at least 2 days ahead, at most 10 guests a day. Change the article
// when those settings change. Foraging on a different day from the meal, or
// on a Sunday (subject to availability), goes through the team on WhatsApp.
const BOOKING_URL =
  "https://revasi.net/restaurants/locavorenxt/availability?utm_source=website&utm_medium=referral&utm_campaign=a-foraging-experience-in-bali-with-locavore-nxt";
const WHATSAPP_URL = "https://wa.me/6282144956226";
const BOSS_STORY = "/editorial/habitat/boss-in-the-wild";

const FAQS = [
  {
    question: "Can you go foraging without eating at Locavore NXT?",
    answer:
      "No. The foraging experience is an extra on a lunch or dinner booking at Locavore NXT, so you need a table first. If you book the Full NXT Experience, with a night in one of The Wood Rooms, you can tell us you're interested in foraging on the booking form and our team will contact you about the schedule and the cost.",
  },
  {
    question: "How far ahead do you need to book the foraging experience?",
    answer:
      "At least 2 days ahead. We take up to 10 guests a day, from Monday to Saturday, so book earlier if your dates are fixed. Sundays are possible too, subject to availability: message our team on WhatsApp.",
  },
  {
    question: "What should you wear, and what happens if it rains?",
    answer:
      "Wear comfortable walking shoes. Foraging goes ahead in the rain too, and we provide umbrellas and ponchos.",
  },
  {
    question: "Can children join the foraging experience?",
    answer:
      "Yes, there is no minimum age for foraging. For the tasting menu, children over 10 are welcome if you think a meal of several hours suits them.",
  },
  {
    question: "Can you join with allergies or a special diet?",
    answer:
      "Yes. The breakfast and the lunch in the jungle can be made vegetarian or vegan. Tell us about allergies and dietary needs when you book, so we know before the day.",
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

// A fact still waiting on Alexa or Yulia, highlighted yellow on the preview. Write each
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
      quality={90}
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
          width={1600}
          height={2000}
          sizes="(max-width: 800px) 50vw, 400px"
          quality={90}
          className="w-full h-auto rounded-2xl"
        />
      ))}
    </div>
    {caption && <Caption>{highlight(caption)}</Caption>}
  </figure>
);

const ForagingExperienceGuide = ({ homeAPI, settingAPI, footerAPI }) => {
  const router = useRouter();
  const appContext = useAppContext();
  const [home] = homeAPI;
  const [setting] = settingAPI;
  const [footer] = footerAPI;

  const [baseUrl, setBaseUrl] = useState(absoluteUrl(CURRENT_HREF));
  const [snackBar, setSnackBar] = useState(false);

  const article = {
    title: TITLE,
    category: { title: "Experiences" },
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
                The foraging experience at Locavore NXT is a morning in the
                jungle of Payangan, north of Ubud, with the forager who finds
                wild ingredients for our kitchen. You learn what grows there and
                taste it, then sit down to a Balinese lunch cooked with wild
                ingredients. It costs IDR 1,250,000++ per person, and you add it
                to a lunch or dinner booking at NXT.
              </P>

              <Figure
                src={HERO_IMAGE}
                alt={HERO_ALT}
                width={HERO_WIDTH}
                height={HERO_HEIGHT}
                caption="Freshly picked leaves on a foraging morning during Into the Wild: Liquid Basecamp, our event for bartenders."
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
                    <strong>What:</strong> a morning of foraging with NXT’s own
                    forager, with a light breakfast before and lunch in nature
                    after.
                  </li>
                  <li>
                    <strong>Where:</strong> you meet at Locavore NXT in
                    Lodtunduh and go by car to the jungle in Payangan.
                  </li>
                  <li>
                    <strong>When:</strong> Monday to Saturday from 8:30 AM, and
                    on Sundays too, depending on available places.
                  </li>
                  <li>
                    <strong>How long:</strong> 3 to 4.5 hours.
                  </li>
                  <li>
                    <strong>Price:</strong> IDR 1,250,000++ per person, with the
                    car from NXT to the jungle and back included.
                  </li>
                  <li>
                    <strong>Group size:</strong> up to 10 guests a day.
                  </li>
                  <li>
                    <strong>Booking:</strong> online, at least 2 days ahead, as
                    an extra with lunch or dinner at NXT.
                  </li>
                </ul>
              </div>

              <H2>What happens on a foraging experience in Bali?</H2>
              <P>
                The day begins at 8:30 AM at Locavore NXT, with coffee and a
                light breakfast. Then a car takes you to Payangan and you head
                into the jungle. Our forager shows you which plants you can eat,
                in the jungle and on the farmland around it, and you taste as
                you go.
              </P>
              <P className="mt-4">
                It is part foraging tour, part long lunch. The morning ends at a
                table in nature, with traditional Balinese food cooked with wild
                ingredients from the landscape around you.
              </P>

              <Figure
                src="/guides/foraging-walk.webp"
                alt="A group in straw hats walking in single file down a green slope, with tall bamboo behind them"
                width={2400}
                height={1600}
                caption="Walking down through the bamboo on a foraging morning during Into the Wild."
              />

              <H2>Why is the foraging experience worth it?</H2>
              <P>
                There are plenty of walks through the rice fields around Ubud.
                This is a different kind of morning: you spend it on a farmer’s
                own land, with the people who find the ingredients for our
                kitchen.
              </P>
              <ul className="list-disc pl-6 mt-5 flex flex-col gap-3 text-[1.0625rem] sm:text-lg leading-relaxed marker:opacity-50">
                <li>
                  <strong>You go with our own forager.</strong> Boss is NXT’s
                  Sous Chef and Head Forager, not a tour guide, and he has been
                  foraging for the Locavore kitchen for more than 12 years.
                </li>
                <li>
                  <strong>It’s a farmer’s land, not a tourist trail.</strong>{" "}
                  You forage on Pak Agung’s land in Payangan, where the
                  village’s customary law still protects the landscape.
                </li>
                <li>
                  <strong>It’s private and exclusive.</strong> We take no more
                  than 10 guests a day onto Pak Agung’s private land, so there
                  is time for every question, and Pak Agung is usually around to
                  join in.
                </li>
                <li>
                  <strong>Everything is taken care of.</strong> Breakfast and
                  coffee at NXT, the car there and back, the morning in the
                  jungle and lunch in nature are all in the price.
                </li>
                <li>
                  <strong>You see where the menu starts.</strong> After a
                  morning in Payangan, you sit down to The Source 2.0 knowing
                  the landscape it comes from.
                </li>
              </ul>

              <H2>Where do you go foraging near Ubud?</H2>
              <P>
                We forage in Payangan, on the land of Pak Agung, a farmer and
                forager we have worked with for years. “His place alone is like
                a condensed version of the whole landscape,” says Boss, our head
                forager. “It’s curated, but still feels wild.”
              </P>
              <P className="mt-4">
                The area is still largely untouched. The village has strong
                adat, or customary law, which protects the land, and development
                hasn’t taken over. “The air’s clean, the people are warm and
                there’s this calm energy to it that you don’t find in many
                places anymore,” he adds. “That’s the kind of experience we
                want to share with our guests. Something honest, grounded and
                very close to nature.”
              </P>
              <P className="mt-4">
                Boss knew Pak Agung long before he joined Locavore: they used to
                fish and hunt together, and have a few drinks. At first, Pak
                Agung didn’t want to send us anything, because he was worried
                he couldn’t meet our expectations. So we guided him, and today
                he is one of the farmers who supply our kitchen.
              </P>
              <P className="mt-4">
                Spend a morning on his land and you see the slower pace of
                farming life in Bali. “They may not have a lot of money, but
                their land is their insurance for the future,” Boss says of the
                farmers he works with. “Being a farmer in Bali is a choice to
                live slow and steady.”
              </P>

              <FigurePair
                images={[
                  {
                    src: "/guides/foraging-jungle.webp",
                    alt: "People walking down a steep green slope between tall trees and palms",
                  },
                  {
                    src: "/guides/foraging-bamboo-hive.webp",
                    alt: "A man with a knife opening a length of bamboo with a bee nest inside, with bees flying around him",
                  },
                ]}
                caption="Into the trees, left, and opening a bee nest inside a length of bamboo, during Into the Wild."
              />

              <H2>Who takes you foraging?</H2>
              <P>
                Everyone calls him Boss. He is NXT’s Sous Chef and Head Forager,
                and he has been with Locavore for more than 12 years. He was
                foraging with chefs Eelke Plasmeijer and Ray Adriansyah from the
                beginning. He has always loved being out in nature, fishing,
                hunting and exploring, so it came naturally. Eelke and Ray
                trusted him to lead the way, and when the restaurant got busier,
                he went out on his own.
              </P>
              <P className="mt-4">
                When chef friends and guests got curious, we started inviting
                them along. Today he guides most of the foraging mornings
                himself. As our magazine put it, if you’ve spent more than five
                minutes with Boss, you’ve probably laughed, learned something
                about a plant you’ve never heard of, and walked away feeling a
                little more upbeat about your day.
              </P>
              <P className="mt-4">
                He has made the mistakes, so you don’t have to. He once picked
                and tasted jepen-jepen, a plant that looks a lot like stinging
                nettle, and his lips swelled up. “Nature doesn’t always give you
                time to double check,” he says. Read more in{" "}
                <InlineLink destination={BOSS_STORY}>
                  our interview with Boss
                </InlineLink>
                .
              </P>

              <FigurePair
                images={[
                  {
                    src: "/guides/foraging-payangan.webp",
                    alt: "Pak Agung, in a sarong and headscarf, and Boss striking a playful pose together under the trees",
                  },
                  {
                    src: "/guides/foraging-leaf-tasting.webp",
                    alt: "A forager in a white T-shirt handing out small green leaves to a group",
                  },
                ]}
                caption="Left, Pak Agung, in the sarong, with Boss. Right, handing out leaves during Into the Wild."
              />

              <H2>What will you find and taste?</H2>
              <P>
                One plant to look out for is cemcem. Balinese people
                traditionally use its leaves in herbal drinks, for hydration and
                to help digestion. We have worked with it for more than 12
                years, in sauces, cocktails and garnishes.
              </P>
              <P className="mt-4">
                In the early days that got us laughed at. Fine dining in Bali
                was still chasing wagyu, foie gras and asparagus, while we
                cooked with leaves people here grew up with. Today you see those
                same ingredients in many other places, and Boss is glad. “It
                supports local farmers and foragers,” he says. “It means the
                system’s shifting.”
              </P>

              <FigurePair
                images={[
                  {
                    src: "/guides/foraging-passion-flower.webp",
                    alt: "A hand holding a large passion flower with purple threads, white petals and green sepals",
                  },
                  {
                    src: "/guides/foraging-passion-fruit.webp",
                    alt: "Half a passion fruit in an open hand, with orange pulp and dark seeds",
                  },
                ]}
                caption="A passion flower, left, and half a passion fruit, from a morning during Into the Wild."
              />

              <H2>How does foraging fit with the tasting menu?</H2>
              <P>
                Foraging shows you the landscape behind The Source 2.0, our
                tasting menu. The menu comes out of a whole season of foraging
                further and growing what we couldn’t find, with no imported
                ingredients. After a morning in Payangan, you will know where
                some of it starts. Our{" "}
                <InlineLink destination="/nxt/blog/tasting-menu-guide">
                  guide to the tasting menu
                </InlineLink>{" "}
                tells you what to expect at the table.
              </P>
              <P className="mt-4">
                Don’t expect one star ingredient. “Our tasting menu is about
                balance,” Boss says. “Everything has to work together. No
                ingredient should overshadow the others.”
              </P>
              <P className="mt-4">
                Foraging doesn’t have to be on the day of your meal, but we
                suggest you come before it, so you know where the ingredients
                on your plate come from. On the same day, dinner is the easy
                match: lunch is in the jungle, and dinner at NXT starts from
                17:30, so there is time to rest in between.
              </P>

              <H2>How much does the foraging experience cost?</H2>
              <P>
                It costs IDR 1,250,000++ per person. That includes the light
                breakfast and coffee at NXT, the car from NXT to the jungle and
                back, the morning with our forager, and lunch. The ‘++’ means
                tax and service are added on top.
              </P>

              <FigurePair
                images={[
                  {
                    src: "/guides/foraging-blossom.webp",
                    alt: "Pink blossom and dark purple berries on red stems, held in a large green leaf",
                  },
                  {
                    src: "/guides/foraging-leaves.webp",
                    alt: "A bunch of freshly picked young leaves, held on one large leaf",
                  },
                ]}
                caption="Blossom and berries, left, and freshly picked leaves, from the same morning."
              />

              <P className="mt-4">
                The foraging comes on top of your meal at NXT. The tasting menu
                is IDR 2,400,000++ per person, at lunch and at dinner.
              </P>

              <H2>How do you book the foraging experience?</H2>
              <P>
                You book it together with your table at Locavore NXT, at least 2
                days ahead. With only 10 places a day, book as soon as your
                dates are set:
              </P>
              <ol className="list-decimal pl-6 mt-5 flex flex-col gap-3 text-[1.0625rem] sm:text-lg leading-relaxed marker:opacity-50">
                <li>
                  <strong>Pick your table.</strong> Open our{" "}
                  <InlineLink destination={BOOKING_URL} blank>
                    booking page
                  </InlineLink>{" "}
                  and choose lunch (Thursday to Saturday) or dinner (Monday to
                  Saturday).
                </li>
                <li>
                  <strong>Add the foraging.</strong> Under ‘Upgrades’, find
                  ‘Foraging experience’ and choose how many of you are going.
                  Not everyone at the table has to join.
                </li>
                <li>
                  <strong>Confirm with a credit card.</strong> The card holds
                  your booking. The foraging is charged after your visit, not
                  when you book.
                </li>
              </ol>
              <P className="mt-5">
                Want to forage on a different day from your meal, or on a Sunday?
                Already have a table, or is your date full? Message our team on{" "}
                <InlineLink destination={WHATSAPP_URL} blank>
                  WhatsApp
                </InlineLink>
                . If you still need a table, read{" "}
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
                  Book a table with foraging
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

export default ForagingExperienceGuide;
