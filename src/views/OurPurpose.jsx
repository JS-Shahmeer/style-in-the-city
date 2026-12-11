"use client";

import React from "react";
import usePageMeta from "@/hooks/usePageMeta";
import PageHero from "@/components/site/PageHero";
import CheckList from "@/components/site/CheckList";
import CtaBand from "@/components/site/CtaBand";
import CtaLink from "@/components/site/CtaLink";
import SectionLabel from "@/components/site/SectionLabel";
import Reveal from "@/components/site/Reveal";
import { Image } from "@/components/ui/image";
import { BOOK_PATH, images } from "@/lib/siteConfig";

const CLOSET_LIFESTYLES = [
  "Working professionals",
  "Stay-at-home moms",
  "Busy executives on the go",
  "Women enjoying retirement",
];

const STYLE_OCCASIONS = [
  "Vacation looks",
  "Social events",
  "Evening and black tie",
  "Concerts",
  "Girls' night out",
  "Your child's banquet",
  "Brunch with the girls",
  "High school reunions",
];

const PURPOSES = [
  {
    id: "purpose-closet",
    label: "Love Your Closet",
    title: "Fall in love with your closet again.",
    image: images.lisaHangerRack,
    alt: "Lisa organizing a clothing rack, holding a skirt on a wooden hanger",
    position: "object-[25%_center]",
    body: [
      "We want you to fall in love with your closet again. With a full overhaul or a light touch-up, we review simple looks that fit your busy life.",
      "Whether you're working, a stay-at-home mom, an executive on the go, or enjoying retirement, we help you declutter and make your best years simple and enjoyable.",
    ],
    list: CLOSET_LIFESTYLES,
    cta: { label: "Explore Love Your Closet", to: "/closet-organization" },
  },
  {
    id: "purpose-style",
    label: "Love Your Style",
    title: "Easy style for a busy life.",
    image: images.lisaHatsSign,
    alt: "Lisa holding the Style In The City sign beside styled outfits with wide-brim hats",
    position: "object-[35%_center]",
    body: [
      "In my years of experience, one simple but significant key to feeling your best and most confident is having simple looks and an easy style while you're living your busy life.",
      "We create confidence and an overall glow in how you look and feel in your daily wardrobe. We can also save you time by prepping your looks for vacations, social events, evening and black tie, and special occasions, casual or formal.",
    ],
    list: STYLE_OCCASIONS,
    cta: { label: "Explore Love Your Style", to: "/personal-styling" },
  },
];

const LOVE_YOURSELF = [
  {
    id: "purpose-holistic-health",
    number: "01",
    title: "Holistic Health",
    kicker: "Reset Your Gut. Reset Your Health. Reset Your Life!",
    body: [
      "A natural, whole-body approach and a different path from the GLP-1 trend: nutrition from the inside out that helps you look and feel your best by supporting your metabolic health.",
      "Trilivy metabolic products are the place to begin your journey to looking and feeling your best. Your skin will glow, your hair will begin to fill in, and your energy will rise. It's a healthy balance of farm-to-table eating, layered in with Trilivy, and I will help you every step of your journey.",
    ],
  },
  {
    id: "purpose-healthy-hair",
    number: "02",
    title: "Healthy Hair",
    kicker: "Healthy products = healthy hair… and scalp.",
    body: [
      "Confidence comes from loving your hair, and it's the perfect pairing with the metabolic gut reset program. Our Egalle line is the beginning of nourishing your hair and scalp.",
    ],
    lines: [
      ["Absoluk", "A vegan-based hair care system packed with vitamins and minerals."],
      ["Ohanic", "A complete organic hair care line with a grape seed base, rich in antioxidants and oil extracts."],
      ["For Gentlemen", "A completely vegan line that helps with dandruff and hair loss, promotes a healthy scalp, and smells amazing."],
    ],
    after:
      "All products come from the Aragon region of Spain, and we have exclusive rights in the US. Your hair will be strong, healthy, and shine!",
  },
];

export default function OurPurpose() {
  usePageMeta({
    title: "Our Purpose — Style In The City Studio",
    description:
      "Love your closet, love your style, love yourself. Simple, easy looks for a busy life, a closet you'll fall in love with again, and holistic health and healthy hair from the inside out.",
    path: "/our-purpose",
  });

  return (
    <>
      <PageHero
        eyebrow="Our Purpose"
        title="Love Your Closet. Love Your Style. Love Yourself."
        copy="Simple, easy, time-saving style for your real life, and a glow that starts from the inside out."
        image={images.lisaPinkHatSign}
        imageAlt="Lisa holding the Style In The City sign in the studio beside a styled outfit and a red hat"
        imageClassName="object-[center_80%]"
        primaryLabel="Book Your Session"
        primaryTo={BOOK_PATH}
        primaryEvent="book_cta_click"
        primaryEventProps={{ location: "purpose_hero" }}
        secondaryLabel="Contact us"
        secondaryTo="/contact"
        tone="dark"
      />

      {PURPOSES.map((purpose, index) => (
        <section
          key={purpose.id}
          id={purpose.id}
          className={index % 2 === 0 ? "border-t border-espresso/10 bg-ivory" : "bg-cream"}
        >
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-24">
            <Reveal className={index % 2 === 0 ? "lg:col-span-7" : "lg:order-2 lg:col-span-7"}>
              <SectionLabel>{purpose.label}</SectionLabel>
              <h2 className="display-lg mt-8 text-espresso">{purpose.title}</h2>
              <div className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-espresso/70">
                {purpose.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8">
                <CheckList items={purpose.list} columns={2} />
              </div>
              <div className="mt-9">
                <CtaLink to={purpose.cta.to} variant="textLink">
                  {purpose.cta.label}
                </CtaLink>
              </div>
            </Reveal>

            <Reveal delay={0.08} className={index % 2 === 0 ? "lg:col-span-5" : "lg:order-1 lg:col-span-5"}>
              <div className="overflow-hidden">
                <Image src={purpose.image} alt={purpose.alt} className={`aspect-[4/5] w-full object-cover ${purpose.position || ""}`} />
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section id="purpose-love-yourself" className="bg-espresso text-ivory">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-28">
          <Reveal className="max-w-3xl">
            <SectionLabel tone="dark">Love Yourself</SectionLabel>
            <h2 className="display-lg mt-8 text-ivory">Look and feel your best, from the inside out.</h2>
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {LOVE_YOURSELF.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.08}>
                <article id={item.id} className="flex h-full flex-col border-t border-ivory/20 pt-8">
                  <p className="eyebrow text-ivory/45">{item.number}</p>
                  <h3 className="display-md mt-5 text-ivory">{item.title}</h3>
                  <p className="eyebrow mt-5 text-ivory/70">{item.kicker}</p>
                  <div className="mt-6 space-y-5 text-[1rem] leading-relaxed text-ivory/70">
                    {item.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {item.lines && (
                    <dl className="mt-7 space-y-5">
                      {item.lines.map(([name, copy]) => (
                        <div key={name} className="border-l border-ivory/25 pl-5">
                          <dt className="font-heading text-[1.05rem] font-bold text-ivory">{name}</dt>
                          <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-ivory/65">{copy}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {item.after && (
                    <p className="mt-7 text-[1rem] leading-relaxed text-ivory/70">{item.after}</p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-14">
            <CtaLink to="/love-yourself" variant="onDark">
              Explore Love Yourself
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-24">
          <Reveal className="lg:col-span-6">
            <SectionLabel>Giving Clothing A Second Life</SectionLabel>
            <h2 className="display-lg mt-8 text-espresso">Less waste. More confidence. More purpose.</h2>
            <div className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-espresso/70">
              <p>
                Pieces you're ready to pass on can start a new chapter for someone else. We prepare
                them with care and deliver them to non-profits such as Dress for Success, always with
                your say-so.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="overflow-hidden">
              <Image
                src={images.clientSweater}
                alt="A client trying on a cream knit sweater during a styling session"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Your Next Step"
        title="Let's create your easy, confident style."
        copy="Wherever you're starting from, we'll make it simple, seamless and enjoyable."
        primaryLabel="Book Your Session"
        primaryTo={BOOK_PATH}
        primaryEvent="book_cta_click"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </>
  );
}
