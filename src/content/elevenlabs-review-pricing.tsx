import Link from "next/link";
import { Callout, CtaBox, Faq, ProsCons, Table, Verdict } from "@/components/ui";

export const elevenLabsFaq = [
  {
    q: "How much does ElevenLabs cost per month?",
    a: "As of December 9, 2026: Free is $0 with 10,000 credits, Starter is $6 a month ($5 on annual billing, $60 a year) with 30,000 credits, Creator is $22 a month ($18.33 annual) with 121,000 credits, Pro is $99 ($82.50 annual) with 600,000 credits, Scale is $299 ($249.17 annual) with 1,800,000 credits and 3 seats, and Business is $990 ($825 annual) with 6,000,000 credits and 10 seats. Enterprise is custom.",
  },
  {
    q: "What can 1,000 ElevenLabs credits do?",
    a: "In the web app, text to speech costs one credit per character on every model, so 1,000 credits is roughly one minute of finished narration. Through the API, the Turbo, Flash and v3 Conversational models cost half a credit per character. Dubbing, speech to text, music and voice changer burn credits far faster: dubbing runs 2,000 to 13,500 credits per minute of source audio.",
  },
  {
    q: "Is the free plan usable commercially?",
    a: "No. The commercial licence starts on the Starter plan. Free is for evaluation and personal, non-commercial projects, and ElevenLabs asks for attribution on free-tier output.",
  },
  {
    q: "Do unused credits roll over?",
    a: "On paid plans, unused credits roll over for up to two months, up to twice your monthly quota, with the balance capped at three times your quota. Free credits do not roll over, and rollover ends if you downgrade or cancel. Pay-as-you-go top-ups expire 12 months after purchase and are separate from the plan balance.",
  },
  {
    q: "Is annual billing cheaper?",
    a: "Yes — ElevenLabs prices annual billing as ten months for twelve, which is why Starter shows $5 instead of $6 and Creator shows $18.33 instead of $22. The discount is 16.7% across every paid tier.",
  },
  {
    q: "How many seats does each plan include?",
    a: "Free through Pro include one full seat plus 20 basic seats. Scale includes three seats, and Business includes ten. A full seat can use every product; basic seats are limited to workspace functions such as viewing and commenting, which is why agencies often need Scale rather than three Creator subscriptions.",
  },
];

export function ElevenLabsReview() {
  return (
    <>
      <p>
        ElevenLabs is no longer just a text-to-speech demo with a generous free tier. It is three
        products behind one credit balance: ElevenCreative for narration, dubbing, music, sound
        effects and video; ElevenAgents for voice agents that answer and place calls; and ElevenAPI
        for developers wiring speech into their own products. The current flagship model, Eleven v4,
        is the one ElevenLabs markets as its most emotive.
      </p>
      <p>
        That breadth is exactly why the pricing page is confusing. Every plan quotes a credit number
        and a rough minute estimate, but those minutes only apply to plain text to speech. One minute
        of dubbing can cost as much as five minutes of narration, and a single sound effect costs more
        than a paragraph of speech. Here is the arithmetic behind each tier.
      </p>

      <Verdict
        label="The verdict"
        headline="Starter is the cheapest honest entry point for a monetised channel. Creator is the plan most individual creators should actually buy, and Pro is where audiobooks and daily upload schedules start to make sense."
        left={{
          title: "Buy ElevenLabs if you…",
          items: [
            "Need natural narration in 90+ languages without a recording booth",
            "Want instant or professional voice cloning with a commercial licence",
            "Will dub existing video rather than re-record it",
            "Need one vendor for speech, dubbing, music and sound effects",
          ],
        }}
        right={{
          title: "Look elsewhere if you…",
          items: [
            "Only need a few thousand characters a month — the free tier covers it",
            "Need per-seat team workflows on a small budget (seats jump at $299)",
            "Rely on ultra-low-latency streaming at scale (that is enterprise territory)",
            "Want transparent per-minute billing instead of credits",
          ],
        }}
      />

      <h2 id="what">What ElevenLabs actually is</h2>
      <p>
        <strong>ElevenCreative</strong> is the editor-facing side: text to speech, speech to text,
        voice cloning (instant and professional), dubbing with a studio editor, music generation,
        sound effects, image and video generation, and an all-in-one production editor for podcasts
        and audiobooks. ElevenLabs says its voice library holds 17,500+ voices and its speech engine
        covers 90+ languages.
      </p>
      <p>
        <strong>ElevenAgents</strong> is the conversational side — agents that handle inbound support
        calls or outbound qualification, with tools, hand-offs and analytics. It shares the same credit
        pool, which matters: voice-agent minutes are priced differently from narration and can drain a
        plan in a way the minute estimates never hint at.
      </p>
      <p>
        <strong>ElevenAPI</strong> is the developer surface for all of the above, with model tiers
        that trade expressiveness for latency. If you are embedding speech in a product, the API is
        where the plan selection actually happens, and where the half-credit Flash and Turbo models
        change the math.
      </p>

      <h2 id="pricing">Every plan, priced</h2>
      <Table
        head={["Plan", "Monthly", "Annual (per month)", "Credits / month", "Seats", "Unlocks"]}
        rows={[
          ["Free", "$0", "$0", "10,000", "1", "Evaluation only, no commercial licence"],
          ["Starter", "$6", "$5", "30,000", "1 + 20 basic", "Commercial licence, instant cloning, dubbing studio"],
          ["Creator", "$22", "$18.33", "121,000", "1 + 20 basic", "Professional voice cloning, extra credit purchases"],
          ["Pro", "$99", "$82.50", "600,000", "1 + 20 basic", "44.1 kHz PCM output, 192 kbps audio"],
          ["Scale", "$299", "$249.17", "1,800,000", "3 + 20 basic", "Team collaboration, 3 professional clones"],
          ["Business", "$990", "$825", "6,000,000", "10 + 20 basic", "Low-latency TTS, 10 professional clones"],
          ["Enterprise", "Custom", "Custom", "Custom", "Custom", "DPA/SLA, HIPAA BAA, SSO, managed dubbing"],
        ]}
        caption="Source: elevenlabs.io/pricing, read December 9, 2026. USD before tax. ElevenLabs often runs a first-month promotion on Starter ($1) and Creator ($11)."
      />

      <p>
        There is a real cliff between Pro at $99 and Scale at $299. Pro gives one seat and 600,000
        credits; Scale gives three seats, 1.8 million credits and team collaboration for triple the
        price. If two people on a marketing team each need a login, Scale is effectively the entry
        point — the jump is not really about credits at all.
      </p>

      <h2 id="credits">What a credit buys</h2>
      <p>
        ElevenLabs publishes its credit costs in the pricing FAQ, and they are not interchangeable
        across products. The table below converts each product into credits and, where it makes
        sense, into minutes.
      </p>
      <Table
        head={["Product", "Credits", "What that means in practice"]}
        rows={[
          ["Text to speech (web app)", "1 per character", "1,000 credits ≈ 1 minute of speech"],
          ["Text to speech (API, v4 / v3 / Multilingual v2)", "1 per character", "Same as web"],
          ["Text to speech (API, Flash / Turbo / v3 Conversational)", "0.5 per character", "≈ 2,000 characters per minute of credits"],
          ["Speech to text", "330 per minute", "≈ 3 minutes of transcription per 1,000 credits"],
          ["Dubbing (automatic, in app)", "2,000–3,000 per minute", "Per target language, not per source file"],
          ["Dubbing (ElevenCreative / Dubbing v2)", "5,000–13,500 per minute", "The expensive way to localise video"],
          ["Music", "~900 per minute", "Roughly 11 minutes of music on Starter"],
          ["Sound effects", "200 per generation (40/sec manual)", "Cheap individually, adds up in bulk"],
          ["Voice changer / isolator", "1,000 per minute", "Same cost as a minute of narration"],
        ]}
        caption="Source: elevenlabs.io/pricing FAQ, read December 9, 2026. Costs shown before generation in the app may vary by model and resolution."
      />

      <p>
        That single table explains most billing surprises. A creator who narrates ten minutes a month
        is nowhere near their limit; a creator who dubs ten minutes into four languages has just spent
        80,000 to 540,000 credits depending on the dubbing path. ElevenLabs prices dubbing per source
        minute per target language, which is fair but brutal: a 20-minute episode localised into five
        languages is 100 billed minutes before you regenerate a single line.
      </p>

      <h2 id="workloads">Four workloads, four plans</h2>
      <p>
        These are worked examples using list prices and the credit costs above. They assume you
        regenerate some lines, so there is a buffer.
      </p>

      <h3>1. YouTube channel: four 1,500-word videos a month</h3>
      <p>
        1,500 words is roughly 9,000 characters, so four videos is 36,000 credits — just over
        Starter’s 30,000. Add one re-recorded paragraph per video and you are at 40,000+.{" "}
        <strong>Creator at $22</strong> covers it with room to spare, and it unlocks professional voice
        cloning, which is the difference between “AI voice” and “your voice”.
      </p>

      <h3>2. Audiobook: 60,000 words</h3>
      <p>
        60,000 words is about 360,000 characters, plus corrections. <strong>Pro at $99</strong>{" "}
        (600,000 credits) is the first plan with enough headroom, and it is also where the 44.1 kHz PCM
        output and 192 kbps audio matter — audiobook distributors reject thin, compressed files.
      </p>

      <h3>3. Podcast localisation: 40-minute episodes, four a month, two languages</h3>
      <p>
        160 source minutes × 2 target languages = 320 billed dubbing minutes. At 5,000 credits per
        minute inside ElevenCreative that is 1.6 million credits — <strong>Scale at $299</strong>{" "}
        (1.8 million, three seats) is the only tier that fits, and you will still watch the meter.
        Automated dubbing in the app at 2,000 credits per minute would be half the cost, with a
        watermark or lower fidelity depending on the option you choose.
      </p>

      <h3>4. Product team adding voice to an app</h3>
      <p>
        A support flow that speaks 50,000 characters a day is 1.5 million credits a month. On the API
        with Flash or Turbo at half a credit per character, the same volume is 750,000 credits —{" "}
        <strong>Pro</strong> territory. This is why the API model choice, not the plan name, decides
        your bill.
      </p>

      <Callout title="The 30,000-credit trap" warn>
        <p>
          Starter’s “30k credits ≈ 30 minutes” is accurate for narration and misleading for everything
          else. If your plan involves dubbing, speech to text or voice agents, price those first and
          check whether the remaining credits still cover your narration.
        </p>
      </Callout>

      <h2 id="fine-print">Fine print that changes the bill</h2>
      <ul>
        <li>
          <strong>Annual billing is ten months for twelve.</strong> Starter drops from $6 to $5,
          Creator from $22 to $18.33, Pro from $99 to $82.50. The saving is 16.7%, not the “two months
          free” phrasing people expect from a 20% discount.
        </li>
        <li>
          <strong>Rollover has a ceiling.</strong> Unused paid credits roll over for up to two months,
          up to 2× your quota, with the balance capped at 3×. It stops if you downgrade or cancel.
        </li>
        <li>
          <strong>Top-ups are separate.</strong> Pay-as-you-go credit packs expire 12 months after
          purchase and do not behave like plan credits.
        </li>
        <li>
          <strong>Seats are lopsided.</strong> “1 + 20 basic” sounds like a team plan. Basic seats
          cannot generate at full capability, so a real two-person content team ends up on Scale.
        </li>
        <li>
          <strong>Licence before volume.</strong> The commercial licence starts at Starter. Producing
          a client video on the free plan is a licensing problem, not a billing one.
        </li>
      </ul>

      <h2 id="quality">Voice quality and where it stumbles</h2>
      <ProsCons
        pros={[
          "The most natural prosody of the mainstream TTS APIs, especially on long-form narration",
          "Instant cloning is genuinely fast; professional cloning is good enough for branded content",
          "Dubbing keeps voice character across languages better than most competitors",
          "One credit balance across speech, music, SFX and agents keeps budgeting simple",
          "Generous free tier for evaluation, with 2 free regenerations within 2 hours on the web app",
        ]}
        cons={[
          "Dubbing credits are the single most expensive thing on the platform",
          "Emotional control still needs prompt-level direction, not sliders",
          "Low-latency models trade expressiveness for speed",
          "Plan jumps ($99 → $299 → $990) are steep for small teams",
          "Voice cloning requires consent verification, which slows agency onboarding",
        ]}
      />

      <h2 id="who">Who should pick which plan</h2>
      <p>
        <strong>Testing a voice for a pitch:</strong> stay on Free until the licence matters. Ten
        thousand credits is about ten minutes — enough to judge quality, not enough to publish.
      </p>
      <p>
        <strong>Solo creator publishing weekly:</strong> Creator at $22 ($18.33 annual). It is the
        first tier with professional voice cloning and enough credits for a weekly long-form video
        plus Shorts.
      </p>
      <p>
        <strong>Agency or two-person content team:</strong> budget for Scale. Three seats and 1.8
        million credits cover dubbing work that would otherwise need two Creator plans and a top-up.
      </p>
      <p>
        <strong>Product or platform team:</strong> start on Pro, measure real character volume for a
        month, then negotiate Enterprise once concurrency and DPA terms matter. The API’s half-credit
        models make Pro go further than the headline suggests.
      </p>

      <CtaBox
        heading="Try ElevenLabs on the free tier"
        copy="10,000 credits, no card. Generate a minute of narration, then price your real monthly character count against the table above."
        href="/go/elevenlabs"
        button="Open ElevenLabs"
      />

      <h2 id="faq">FAQ</h2>
      <Faq items={elevenLabsFaq} />

      <p>
        Building the rest of the stack?{" "}
        <Link href="/guides/make-vs-zapier">Make vs Zapier</Link> covers the automation layer, and{" "}
        <Link href="/guides/meetgeek-vs-fireflies">MeetGeek vs Fireflies</Link> covers the meeting
        layer.
      </p>
    </>
  );
}
