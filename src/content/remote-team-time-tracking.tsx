import Link from "next/link";
import { Callout, CtaBox, Faq, ProsCons, Table, Verdict } from "@/components/ui";

export const timeTrackingFaq = [
  {
    q: "How much does Time Doctor cost in 2026?",
    a: "Time Doctor sells one plan at $12 per user a month billed annually, or $14 billed monthly. The optional Data & Security add-on is $3 per user a month on annual billing (or $4 monthly) and requires at least 15 users. There is no free plan; every new account starts with a 14-day trial and no credit card is required.",
  },
  {
    q: "Who counts as a billable Time Doctor user?",
    a: "Anyone with a Time Doctor login, including managers and admins who do not track their own time. If a person uses both the automatic desktop app and the interactive timer, that is two licences.",
  },
  {
    q: "Is screen recording or screenshots optional?",
    a: "Yes. Screenshots and video screen recording are features you can leave off per user or per team, and they are usually the part employees ask about first. Tracking without screenshots still records hours, app and website usage and activity levels.",
  },
  {
    q: "Is it legal to monitor remote employees?",
    a: "It depends on where they work. Most jurisdictions require clear notice, a legitimate business reason and proportionality; some require written consent, and a few require consultation with a works council or union. This article is not legal advice — have counsel review your policy against local law before you switch monitoring on.",
  },
  {
    q: "What is the Data & Security add-on for?",
    a: "It adds SSO, SCIM user provisioning, audit logs, HRIS integration, open API access and two years of data history. Teams buy it when IT requires SSO, HR wants records synced from an HRIS, or finance needs audit logs. It is $3 per user a month annually with a 15-user minimum.",
  },
  {
    q: "Do I need a time tracker at all?",
    a: "If you bill clients by the hour, yes — you need defensible records. If you manage a salaried team, a tracker is a poor substitute for clear goals and a good meeting culture. Many teams are better served by meeting notes and a defended calendar, and add tracking only for contractor or client-billable work.",
  },
];

export function TimeTrackingStack() {
  return (
    <>
      <p>
        Remote work did not remove the need to know where time goes; it removed the corridor
        conversations that used to answer the question informally. Companies responded by buying
        monitoring software, and the results have been mixed — often because the tool was dropped into
        a team with no explanation and no policy.
      </p>
      <p>
        Time Doctor is the most established product in that category, used by more than 10,000
        distributed teams according to the company. In 2026 it simplified its pricing to a single plan,
        which makes the buying decision easier and shifts the real question to how you introduce it.
        Below is the pricing, what the plan actually includes, and the three other tools that do the
        parts a time tracker cannot.
      </p>

      <Verdict
        headline="Time Doctor is a strong fit for agencies, outsourcing firms and client-billable teams that need defensible hour records. For salaried product teams, buy the calendar and meeting layers first and treat tracking as a last resort."
        left={{
          title: "Buy Time Doctor if you…",
          items: [
            "Bill clients or funders by the hour",
            "Run a distributed team across time zones",
            "Need payroll and attendance tied to tracked hours",
            "Must pass an IT security review (add-on covers SSO)",
          ],
        }}
        right={{
          title: "Look elsewhere if you…",
          items: [
            "Manage salaried knowledge workers with clear goals",
            "Need a free tier — there is none",
            "Have a works council or union that must approve monitoring",
            "Only want to understand meeting load (start with notes and calendar)",
          ],
        }}
      />

      <h2 id="pricing">Time Doctor pricing in 2026</h2>
      <p>
        Time Doctor retired its Basic, Standard and Premium tiers. Everyone now buys the same plan,
        which includes the features that used to be premium-only — video screen recording, AI reports,
        executive dashboards, SSO-adjacent controls and the MCP connection to Claude, ChatGPT, Copilot
        and Gemini.
      </p>

      <Table
        head={["Item", "Price", "Notes"]}
        rows={[
          ["Time Doctor plan", "$12 per user / month (annual)", "$14 per user / month month-to-month"],
          ["Data & Security add-on", "$3 per user / month (annual) · $4 monthly", "SSO, SCIM, audit logs, HRIS, API, 2-year history; 15-user minimum"],
          ["Free trial", "14 days", "Full product, no credit card"],
          ["Free plan", "None", "—"],
          ["Billed users", "Every login", "Managers and admins count even if they do not track time"],
        ]}
        caption="Source: timedoctor.com/pricing, read December 9, 2026. USD before tax."
      />

      <p>
        The single-plan model removes the old trap where a team bought Standard, then discovered that
        video recording or AI reports lived one tier up. It also means the only real variable is the
        add-on, and the only real negotiation is seat count.
      </p>

      <h2 id="what">What you get for $12</h2>
      <ul>
        <li>
          <strong>Time and activity</strong> — automatic or user-controlled tracking, online and
          offline, with a timeline report, projects and tasks.
        </li>
        <li>
          <strong>App and website usage</strong> — configurable productivity ratings, so “time in
          Figma” can count as productive and “time in YouTube” does not have to be a disciplinary
          event.
        </li>
        <li>
          <strong>Workload and capacity</strong> — who is stretched, who has room, across projects and
          people, which is the part operations leaders actually use.
        </li>
        <li>
          <strong>Payroll and attendance</strong> — hours handed to payroll, schedules, time approvals,
          leave and break tracking.
        </li>
        <li>
          <strong>AI and MCP</strong> — ask questions about your own data in plain language, or pull it
          into an external assistant for reporting and reconciliation, included at no extra cost.
        </li>
        <li>
          <strong>Controls</strong> — inactivity alerts, real-time notifications and irregular keyboard
          activity detection, plus screenshots and video recording that you can switch off.
        </li>
      </ul>

      <Callout title="The add-on decision, in one line">
        <p>
          If nobody in IT has asked about SSO yet, skip the add-on. The moment a security
          questionnaire arrives, $3 per user is cheaper than the procurement delay it prevents — just
          remember the 15-user minimum.
        </p>
      </Callout>

      <h2 id="cost">Cost at 10, 25 and 50 people</h2>
      <Table
        head={["Team size", "Plan only (annual)", "With Data & Security", "Monthly billing"]}
        rows={[
          ["10 people", "$120/mo · $1,440/yr", "Not available (15-user minimum)", "$140/mo"],
          ["25 people", "$300/mo · $3,600/yr", "$375/mo · $4,500/yr", "$350–$450/mo"],
          ["50 people", "$600/mo · $7,200/yr", "$750/mo · $9,000/yr", "$700–$900/mo"],
        ]}
        caption="Calculated from published prices, annual billing, December 9, 2026. Monthly figures use the $14 base and $4 add-on rates."
      />

      <p>
        For context, $12 per user is roughly the cost of one hour of a mid-level contractor’s time per
        month. The tool pays for itself if it recovers a single unbilled hour per person — which is
        usually the argument that gets it approved, and also the argument that should keep you from
        over-deploying it.
      </p>

      <h2 id="stack">The rest of the stack</h2>
      <p>
        Time tracking answers “how many hours, on what”. It does not answer “what was decided”, “when
        can we meet” or “who does what next”. Those are three different products, and buying them
        deliberately costs less than buying an all-in-one suite that does none of them well.
      </p>

      <h3>Meetings: MeetGeek or Fireflies.ai</h3>
      <p>
        A meeting notetaker removes the hour of transcription work that follows every call and gives
        you a searchable record of decisions. MeetGeek Business is $17 per user a month billed yearly
        with unlimited transcription; Fireflies Business is $19. For a 25-person team that is $425 or
        $475 a month — more than the time tracker, and usually a better return, because it removes work
        rather than measuring it. See{" "}
        <Link href="/guides/meetgeek-vs-fireflies">our full comparison</Link>.
      </p>

      <h3>Calendar: Reclaim.ai</h3>
      <p>
        If the team’s problem is fragmented time rather than unknown time, a scheduling layer does more
        than a tracker. Reclaim Business is $15 per seat a month billed yearly and protects focus
        blocks, adds buffers and syncs task lists into the week.{" "}
        <Link href="/guides/reclaim-ai-review">Full review here</Link>.
      </p>

      <h3>Automation: Make</h3>
      <p>
        The glue between these tools is usually a workflow platform: new meeting summary posted to
        Slack, tracked hours pushed into a project tool, weekly capacity report emailed to leads. Make
        Core at $16 a month billed yearly covers most of it.{" "}
        <Link href="/guides/make-vs-zapier">Make vs Zapier</Link> explains where that price comes from.
      </p>

      <Table
        head={["Layer", "Tool", "25-person team, annual"]}
        rows={[
          ["Time and activity", "Time Doctor ($12)", "$300/mo"],
          ["Meetings and notes", "MeetGeek Business ($17)", "$425/mo"],
          ["Calendar", "Reclaim Business ($15)", "$375/mo"],
          ["Automation", "Make Core ($16 flat)", "$16/mo"],
          ["Total", "—", "$1,116/mo · $13,392/yr"],
        ]}
        caption="Illustrative stack built from published list prices, December 9, 2026. Not every team needs all four layers."
      />

      <h2 id="rollout">Rolling it out without losing trust</h2>
      <p>
        Monitoring fails for organisational reasons far more often than technical ones. The teams that
        introduce it successfully tend to do five things in order.
      </p>
      <ol>
        <li>
          <strong>Say what is measured and what is not.</strong> Publish a one-page policy: hours and
          app usage are recorded, screenshots are off by default, personal devices are never tracked,
          and no one is disciplined on raw activity scores alone.
        </li>
        <li>
          <strong>Start with the people who benefit.</strong> Client-billable contractors usually want
          the record; they are the natural pilot. Expand to salaried teams only if a real question
          remains unanswered.
        </li>
        <li>
          <strong>Report upward in aggregates.</strong> Leadership gets capacity and utilisation;
          individuals see their own data first. A dashboard that ranks people by keystrokes invites
          gaming and resignations in equal measure.
        </li>
        <li>
          <strong>Keep screenshot capture off unless a client contract demands it.</strong> The feature
          exists; the default should not be suspicion.
        </li>
        <li>
          <strong>Set a retention limit.</strong> Two years of history is a procurement feature, not a
          default you need. Delete what you do not use.
        </li>
      </ol>

      <h2 id="legal">Monitoring, consent and privacy</h2>
      <p>
        Employee monitoring is regulated, and the rules are local. In the EU, the GDPR requires a
        lawful basis, necessity and proportionality, and many member states require consultation with
        a works council before monitoring is introduced. In the US, several states require written
        notice or consent before electronic monitoring, and the rules differ for company and personal
        devices. In the UK, employers generally need a documented impact assessment and a clear
        policy.
      </p>
      <p>
        Practical minimum: written notice to every employee, a legitimate documented purpose, data
        minimisation (no personal-device tracking, no continuous video by default), a defined
        retention period, and access limited to the people who need it. None of that is legal advice —
        have counsel review the policy against the countries your team actually works in.
      </p>

      <ProsCons
        pros={[
          "One plan with no feature gates — no upgrade trap",
          "Genuine payroll, attendance and client-billing records",
          "Included AI and MCP access at no extra cost",
          "Broad integration list and a mature desktop agent",
        ]}
        cons={[
          "No free tier; 14-day trial only",
          "Managers and admins count as billable seats",
          "SSO and audit logs cost extra with a 15-user minimum",
          "Monitoring-heavy defaults need deliberate tuning to avoid trust damage",
        ]}
      />

      <h2 id="who">Who should buy it</h2>
      <p>
        <strong>Agencies and outsourcing firms:</strong> yes. Billable-hour defensibility is the whole
        point, and Time Doctor’s payroll and client-reporting features are built for it.
      </p>
      <p>
        <strong>Distributed startups with salaried staff:</strong> probably not yet. Fix the meeting
        and calendar layers first; if capacity questions remain after that, pilot tracking with
        volunteers.
      </p>
      <p>
        <strong>Companies with an IT-managed estate:</strong> the Data & Security add-on is the version
        you will actually be allowed to deploy, so budget $15 per user rather than $12.
      </p>

      <CtaBox
        heading="Start a 14-day Time Doctor trial"
        copy="The full product, no card. Run it with five willing people before you decide on a company-wide rollout."
        href="/go/timedoctor"
        button="Open Time Doctor"
      />

      <h2 id="faq">FAQ</h2>
      <Faq items={timeTrackingFaq} />

      <p>
        Building the rest of the stack:{" "}
        <Link href="/guides/reclaim-ai-review">Reclaim.ai review</Link>,{" "}
        <Link href="/guides/meetgeek-vs-fireflies">MeetGeek vs Fireflies.ai</Link>, and{" "}
        <Link href="/guides/make-vs-zapier">Make vs Zapier</Link>.
      </p>
    </>
  );
}
