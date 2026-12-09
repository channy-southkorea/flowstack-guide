import Link from "next/link";
import { Callout, CtaBox, Faq, ProsCons, Table, Verdict } from "@/components/ui";

export const meetGeekFaq = [
  {
    q: "Is MeetGeek or Fireflies cheaper?",
    a: "They are within a dollar of each other on the paid plans. MeetGeek Pro is $15.99 per user a month billed monthly or $9.99 billed yearly; Fireflies Pro is $18 monthly or $10 yearly. At Business level MeetGeek is $27 monthly or $17 yearly against Fireflies at $29 or $19. The free plans differ far more than the paid ones.",
  },
  {
    q: "Which free plan is better?",
    a: "It depends on how you meet. MeetGeek Basic gives 3 hours of transcription a month with AI summaries and 3 months of transcript storage. Fireflies Free gives unlimited transcription and summaries but only 400 minutes of storage for the whole team and a 2-hour cap per meeting. MeetGeek suits a light monthly load; Fireflies suits heavy months where you delete recordings afterwards.",
  },
  {
    q: "Do both tools record meetings without a bot joining?",
    a: "MeetGeek does, natively: its desktop app records anything on your machine, its mobile app records in-person conversations, and its browser extension covers browser calls. Fireflies is primarily a bot that joins the call, with file upload as the alternative. If a bot joining is a dealbreaker for clients, that is MeetGeek’s clearest advantage.",
  },
  {
    q: "Which is better for CRM updates after sales calls?",
    a: "Both sync to HubSpot, Salesforce and Pipedrive. MeetGeek pushes further with event-driven agents that can update a CRM, create a task or post a Slack alert when a meeting ends or a keyword appears. Fireflies counters with AskFred across meetings, email and Slack, plus FredBots for recurring tasks.",
  },
  {
    q: "Can I keep meeting data in the EU?",
    a: "MeetGeek lets every plan, including the free one, choose EU or US data storage. Fireflies offers private storage and custom data retention on Enterprise; on lower plans data residency is not a self-serve choice.",
  },
  {
    q: "Do either offer HIPAA compliance?",
    a: "MeetGeek says a HIPAA BAA is available on annual plans and lists SOC 2 Type II, ISO 9001, GDPR and CCPA. Fireflies lists HIPAA-ready status with a BAA on Enterprise, alongside SSO, SCIM and audit logs.",
  },
];

export function MeetGeekVsFireflies() {
  return (
    <>
      <p>
        AI notetakers have converged on the same demo: the bot joins, the transcript appears, the
        summary lands in your inbox. What separates MeetGeek and Fireflies.ai in 2026 is everything
        around that demo — how the meeting gets captured in the first place, what the free tier
        actually allows, and how much of the follow-up work the tool will do without being asked.
      </p>
      <p>
        MeetGeek positions itself as a meeting automation platform for teams that meet online, hybrid
        and in person, with a bot-free recording path and event-driven agents. Fireflies positions
        “Fred” as an AI teammate that lives across meetings, email and Slack. Both sell per seat, both
        claim 100+ languages, and both have a free plan that a small team can live on for a while.
      </p>

      <Verdict
        headline="MeetGeek is the better fit for hybrid and client-facing teams that cannot put a bot in the room. Fireflies is the better fit for teams that want a searchable knowledge layer across meetings, email and Slack."
        left={{
          title: "Pick MeetGeek if you…",
          items: [
            "Record in person or in tools a bot cannot join",
            "Want EU or US data residency on every plan, including free",
            "Need automation that updates a CRM the moment a call ends",
            "Want unlimited transcription for a flat $17 per seat",
          ],
        }}
        right={{
          title: "Pick Fireflies if you…",
          items: [
            "Want notes, email and Slack answers in one assistant",
            "Transcribe a lot on the free plan and delete afterwards",
            "Need conversation intelligence and deal-risk tracking",
            "Already standardised on SSO/SCIM at enterprise level",
          ],
        }}
      />

      <h2 id="pricing">Pricing, side by side</h2>
      <Table
        head={["Plan", "MeetGeek (monthly / yearly)", "Fireflies (monthly / yearly)", "Transcription"]}
        rows={[
          ["Free", "$0", "$0", "MeetGeek 3 h/mo · Fireflies unlimited"],
          ["Pro", "$15.99 / $9.99", "$18 / $10", "MeetGeek 20 h/mo + $0.50/h · Fireflies unlimited"],
          ["Business", "$27 / $17", "$29 / $19", "Unlimited on both"],
          ["Enterprise", "Custom", "$39 (annual only)", "Unlimited on both"],
        ]}
        caption="Per user per month, USD. Sources: meetgeek.ai/pricing and fireflies.ai/pricing, read December 9, 2026."
      />

      <p>
        The paid prices are close enough that price should not decide this. The free plans are where
        the two products genuinely diverge, and the difference is philosophical rather than
        mathematical.
      </p>

      <Table
        head={["Free-tier limit", "MeetGeek Basic", "Fireflies Free"]}
        rows={[
          ["Transcription", "3 hours per month", "Unlimited"],
          ["Storage", "3 months of transcripts, 1 month of audio", "400 minutes per team"],
          ["Max meeting length", "2 hours", "2 hours"],
          ["AI summaries", "Every meeting", "Every meeting"],
          ["AI chat across meetings", "Yes", "Yes (AskFred)"],
          ["Integrations", "Core set, API and MCP at 100 requests/day", "Limited integrations"],
          ["Card required", "No", "No"],
        ]}
        caption="Sources: meetgeek.ai/pricing, meetgeek.ai/ai-agent-instructions and fireflies.ai/pricing, read December 9, 2026."
      />

      <Callout title="How to choose between the free plans">
        <p>
          Count your monthly meeting hours. Under three hours, MeetGeek Basic is the cleaner deal
          because summaries and storage are included and nothing expires mid-quarter. If you clear
          twenty hours in a busy month and do not need to keep the recordings, Fireflies Free
          transcribes all of it — you just cannot store it.
        </p>
      </Callout>

      <h2 id="capture">Capture: bot, no bot, in person</h2>
      <p>
        MeetGeek’s capture story is the most complete of the mainstream notetakers. A meeting agent
        can auto-join Zoom, Google Meet and Teams calls; a desktop app records anything happening on
        the machine without a bot appearing in the participant list; a mobile app records in-person
        conversations and phone calls; and a browser extension covers browser-based dialers. It also
        accepts uploaded audio and video.
      </p>
      <p>
        Fireflies is bot-first: Fred joins the meeting, records, transcribes and summarises, and you
        can upload a file for anything the bot could not attend. There is a desktop app, a mobile app
        and a Chrome extension, and Live Assist gives real-time answers inside the call. For a
        fully-remote team this is more than enough. For a consultant whose clients flinch at a
        recording bot, or a site visit where nobody is on a video call, it is a real limitation.
      </p>

      <h2 id="notes">Notes, summaries and search</h2>
      <p>
        Both produce a transcript, a structured summary with decisions and action items, and a chat
        interface you can ask questions across meetings. MeetGeek adds meeting templates and automatic
        meeting-type detection — a sales call gets a sales summary, a standup gets a standup summary —
        plus folders, tags and personal analytics.
      </p>
      <p>
        Fireflies’ differentiator is reach. AskFred answers across meetings, documents, email and
        connected work apps, not just transcripts; Fred can catch you up on an inbox, draft a reply,
        or answer a question in Slack when tagged. If your team already runs on Slack and Gmail, that
        reduces the number of places people look for an answer. It is also the reason Fireflies feels
        less like a notetaker and more like a knowledge layer.
      </p>

      <h2 id="automation">What happens after the call</h2>
      <p>
        MeetGeek exposes the more explicit automation model. From Pro, event-driven agents watch the
        meeting stream and act through your connected tools: updating a CRM with structured fields,
        splitting action items into Notion, creating Jira or Linear tickets from bug mentions, or
        posting a Slack alert when a churn signal appears. You define the trigger — meeting end, a
        keyword, a pattern across calls, or a schedule — and the agent runs the workflow. Native
        Zapier, Make and n8n connections cover the rest.
      </p>
      <p>
        Fireflies automates through FredBots (recurring tasks on a schedule) and AI Skills, and its
        integrations catalogue is the broader of the two at 240+ apps. The practical difference:
        MeetGeek ships pre-built meeting workflows you can enable, while Fireflies gives you a general
        assistant and expects you to direct it.
      </p>

      <h2 id="team">Team features and analytics</h2>
      <p>
        MeetGeek Business adds team and group spaces, automatic sharing with the right people,
        comments on meetings, team meeting analytics and custom branding, all with private meetings as
        the default and rules to skip internal calls. Fireflies Business adds conversation
        intelligence, team analytics for admins, public meeting access and user groups; Enterprise
        layers on a rules engine, SSO, SCIM, audit logs and a super admin role.
      </p>
      <p>
        If your goal is coaching — talk-time ratios, objection handling, deal risk — Fireflies’
        conversation intelligence is the more developed product and it starts at Business. If your goal
        is making sure the right notes reach the right people without anyone forwarding anything,
        MeetGeek’s auto-sharing and team spaces are more directly useful.
      </p>

      <h2 id="security">Security and data residency</h2>
      <p>
        MeetGeek lets every plan choose EU or US data hosting, publishes SOC 2 Type II and ISO 9001
        certification, and says it does not train AI models on customer data. A HIPAA BAA is available
        on annual plans. Fireflies offers private storage, custom data retention and HIPAA-ready status
        with a BAA at Enterprise level, alongside SSO, SCIM and audit logs.
      </p>
      <p>
        For a European team that needs residency without an enterprise contract, that is a point for
        MeetGeek. For a US healthcare or financial services buyer that already has an enterprise
        procurement process, both can clear the bar; Fireflies simply gates more of it behind
        Enterprise.
      </p>

      <h2 id="cost">Cost for a 10-person team</h2>
      <Table
        head={["Scenario", "MeetGeek", "Fireflies"]}
        rows={[
          ["10 seats, Pro, annual", "$99.90/mo ($1,198.80/yr)", "$100/mo ($1,200/yr)"],
          ["10 seats, Business, annual", "$170/mo ($2,040/yr)", "$190/mo ($2,280/yr)"],
          ["10 seats, monthly billing", "$159.90–$270/mo", "$180–$290/mo"],
        ]}
        caption="Calculated from published per-seat prices, December 9, 2026. MeetGeek Pro adds $0.50 per extra transcription hour beyond 20 per seat."
      />

      <p>
        At ten seats the difference is between $0 and $240 a year, which is not a reason to pick
        either. The cost that does bite is the overage model: MeetGeek Pro charges $0.50 for each hour
        beyond 20 per user, while Fireflies keeps transcription unlimited and limits storage instead.
        A team of heavy talkers should model a month of real usage before choosing Pro.
      </p>

      <ProsCons
        pros={[
          "Bot-free recording on desktop, mobile and in person",
          "EU/US data residency on every plan, free included",
          "Event-driven agents that update CRM and task tools",
          "Business tier is cheaper while offering unlimited transcription",
        ]}
        cons={[
          "Brand recognition and integration catalogue trail Fireflies",
          "Pro transcription cap (20 h/seat) needs monitoring",
          "Free tier stores transcripts for only 3 months",
          "Conversation-intelligence depth is thinner than Fireflies Business",
        ]}
      />

      <h2 id="who">Who should pick which</h2>
      <p>
        <strong>Consultancies, agencies and field teams:</strong> MeetGeek. Bot-free capture plus
        in-person recording is the deciding feature, and EU hosting removes a procurement objection.
      </p>
      <p>
        <strong>Remote-first product and engineering teams:</strong> Fireflies. Unlimited transcription,
        a deep integration list and Fred’s reach into Slack and email fit how the team already works.
      </p>
      <p>
        <strong>Sales organisations:</strong> Fireflies Business if conversation intelligence and deal
        risk are the point; MeetGeek Business if the priority is pushing clean data into the CRM
        without a RevOps engineer.
      </p>
      <p>
        <strong>Teams under five people:</strong> start free on whichever capture model fits, and
        upgrade only when a limit actually interrupts you. Both free tiers are genuinely usable.
      </p>

      <CtaBox
        heading="Start free with MeetGeek"
        copy="3 hours of transcription a month, summaries included, no card. Enough to test bot-free recording on a real client call."
        href="/go/meetgeek"
        button="Open MeetGeek"
        secondary={{ href: "/go/fireflies", label: "Or compare Fireflies" }}
      />

      <h2 id="faq">FAQ</h2>
      <Faq items={meetGeekFaq} />

      <p>
        Next in the stack:{" "}
        <Link href="/guides/reclaim-ai-review">Reclaim.ai</Link> for the calendar those meetings land
        in, and <Link href="/guides/remote-team-time-tracking">time tracking for remote teams</Link>.
      </p>
    </>
  );
}
