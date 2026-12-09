import Link from "next/link";
import { Callout, CtaBox, Faq, ProsCons, Table, Verdict } from "@/components/ui";

export const reclaimFaq = [
  {
    q: "Is Reclaim.ai free?",
    a: "Yes. The Lite plan is free forever for a one-person team and includes Focus Time, Habits, Buffer Time, Smart Meetings, 5 AI Agents, one week of scheduling range, one calendar sync and one scheduling link. It is a genuine product, not a seven-day trial, but the one-week range and single sync are what push most people to Starter.",
  },
  {
    q: "How much does Reclaim cost per seat?",
    a: "Starter is $10 per seat a month billed yearly or $12 monthly, for teams up to 10 seats. Business is $15 yearly or $18 monthly, up to 100 seats. Enterprise is $22 per seat, annual only, with a 100-seat minimum.",
  },
  {
    q: "Does Reclaim replace Calendly?",
    a: "For many users, yes. Reclaim’s Scheduling Links show availability pulled from your real calendar, including focus blocks, and the free plan includes one link. If you only need a booking page and never want your calendar reorganised, a dedicated scheduler is simpler and cheaper.",
  },
  {
    q: "Which calendars does Reclaim support?",
    a: "Reclaim works with Google Calendar and Microsoft 365/Outlook, and it syncs task lists from tools such as Asana, Jira, Linear, ClickUp and Todoist. The number of calendar syncs you can run depends on your plan: one on Lite, three on Starter and unlimited on Business.",
  },
  {
    q: "Will Reclaim move my meetings without asking?",
    a: "Smart Meetings can reschedule flexible internal meetings to protect focus time, and you set the rules for which meetings may move. External meetings with clients are not reshuffled by default. Teams that find this intrusive usually restrict Smart Meetings to internal one-on-ones.",
  },
  {
    q: "Can a team mix plans?",
    a: "No. Reclaim requires every user on a team to be on the same plan type, so a ten-person team buying Starter needs ten Starter seats. Enterprise is annual only with a 100-seat minimum.",
  },
];

export function ReclaimReview() {
  return (
    <>
      <p>
        Reclaim.ai is an AI scheduling layer that sits on top of Google Calendar or Outlook and
        rearranges your week around the work you say matters. Instead of you finding time for deep
        work, Reclaim holds that time, defends it when a meeting lands on top of it, and moves it
        somewhere sensible. The same machinery handles recurring habits, buffers between meetings,
        task syncing and booking links.
      </p>
      <p>
        That is a different product from a calendar app and from a booking tool, and it explains both
        why people love it and why some teams bounce off it. Reclaim is at its best when your calendar
        is crowded with meetings that other people control. It is at its worst when you need it to
        respect a schedule that is already deliberate.
      </p>

      <Verdict
        headline="The free Lite plan is one of the most generous in this category, and Starter at $10 is the right buy for individuals. Business only makes sense once you want shared policies and team-level analytics."
        left={{
          title: "Buy Reclaim if you…",
          items: [
            "Lose focus time to a meeting-heavy calendar",
            "Want habits and buffers scheduled automatically",
            "Run task tools and want them blocked into the week",
            "Need one assistant layer across several calendars",
          ],
        }}
        right={{
          title: "Skip Reclaim if you…",
          items: [
            "Control your own calendar and rarely get double-booked",
            "Only need a public booking page (use a scheduler)",
            "Work in a team where moving meetings is politically costly",
            "Run more than one calendar on a free account",
          ],
        }}
      />

      <h2 id="what">What Reclaim does</h2>
      <p>
        The product is a set of scheduling habits you define once and Reclaim maintains. The core
        pieces:
      </p>
      <ul>
        <li>
          <strong>Focus Time</strong> — you set a weekly target (say 15 hours), and Reclaim blocks it
          across the week, splitting it into sessions long enough to be useful and moving it when
          meetings invade.
        </li>
        <li>
          <strong>Habits</strong> — recurring personal events such as a daily walk, a weekly review or
          a gym slot that flex around meetings rather than being cancelled by them.
        </li>
        <li>
          <strong>Buffer Time</strong> — automatic prep and recovery gaps before and after meetings,
          plus travel time for in-person ones.
        </li>
        <li>
          <strong>Smart Meetings</strong> — internal meetings that Reclaim is allowed to reschedule to
          protect focus blocks, with rules for which meetings may move.
        </li>
        <li>
          <strong>Tasks</strong> — tasks from Asana, Jira, Linear, ClickUp or Todoist get scheduled onto
          the calendar by priority rather than sitting in a list.
        </li>
        <li>
          <strong>Scheduling Links</strong> — a booking page that offers the availability your calendar
          actually has, including focus blocks.
        </li>
        <li>
          <strong>Calendar Sync, Slack status sync and analytics</strong> — availability blocked across
          accounts, status mirrored into Slack, and a Deep Work Index for teams that want numbers.
        </li>
      </ul>
      <p>
        Reclaim also ships an agent library — burnout-risk analysis, meeting-health analysis,
        travel-aware scheduling, daily planning automation — which is where the “AI agents” counts in
        the pricing table come from. Reclaim says 600,000+ users across 70,000 companies and a 4.8 G2
        rating; those are the vendor’s figures, not an independent audit.
      </p>

      <h2 id="pricing">Plans and prices</h2>
      <Table
        head={["Plan", "Annual (per seat/mo)", "Monthly", "Seats", "Scheduling range", "Calendar syncs"]}
        rows={[
          ["Lite", "$0", "$0", "1", "1 week", "1"],
          ["Starter", "$10", "$12", "Up to 10", "8 weeks", "3"],
          ["Business", "$15", "$18", "Up to 100", "12 weeks", "Unlimited"],
          ["Enterprise", "$22", "Annual only", "100+", "12 weeks", "Unlimited"],
        ]}
        caption="Source: reclaim.ai/pricing, read December 9, 2026. USD per seat per month, before tax."
      />

      <p>
        Reclaim’s toggle advertises “save 20%” on annual billing, and its help centre says 29%; the
        published list prices work out to 16.7% ($10 × 12 = $120 against $12 × 12 = $144). Budget on
        the list prices and treat any launch promotion as a bonus rather than a plan.
      </p>

      <h3>What each tier adds</h3>
      <Table
        head={["Feature", "Lite", "Starter", "Business", "Enterprise"]}
        rows={[
          ["Focus Time, Habits, Buffer Time", "Yes", "Yes", "Yes", "Yes"],
          ["Smart Meetings", "Yes", "Yes", "Yes", "Yes"],
          ["AI Agents", "5 total", "10 per seat", "100 per seat", "Unlimited"],
          ["Integrations", "Limited", "Unlimited", "Unlimited + webhooks", "Unlimited + webhooks"],
          ["Team OOO calendar", "No", "No", "Yes", "Yes"],
          ["Delegated access (EAs)", "No", "No", "Yes", "Yes"],
          ["SSO & SCIM", "No", "No", "No", "Yes"],
          ["Org-chart aware scheduling", "No", "No", "No", "Yes"],
        ]}
        caption="Source: reclaim.ai/pricing, read December 9, 2026. Feature lists are cumulative."
      />

      <h2 id="lite">How far the free Lite plan goes</h2>
      <p>
        Lite is the same scheduling engine with the guardrails on. You get one week of scheduling
        range, one calendar sync, one scheduling link and five AI agents, for one person. For a
        freelancer with a single work calendar, that is legitimately all you need: focus time gets
        defended, buffers appear, and the booking link replaces a paid scheduler.
      </p>
      <p>
        The limits bite in specific ways. One calendar sync means a personal calendar and a work
        calendar cannot both block availability. A one-week range means Reclaim cannot hold a focus
        block that is two weeks out — it will not see it yet. And one scheduling link with Reclaim
        branding is fine for a solo consultant, awkward for anyone client-facing at volume.
      </p>

      <Callout title="The cheapest upgrade path">
        <p>
          If you only need more calendar syncs and a longer range, Starter at $10 is the answer and
          Business is overkill. Business earns its $5 when you want editorial control over team
          calendars — shared out-of-office visibility, delegated access for an assistant, and
          unlimited syncs across several accounts.
        </p>
      </Callout>

      <h2 id="starter-business">Starter vs Business</h2>
      <p>
        Starter covers up to ten seats with three calendar syncs and three scheduling links per seat,
        plus unlimited integrations and task recommendations. For most small teams that is the whole
        product, and the useful ceiling is seats rather than features.
      </p>
      <p>
        Business is where the team layer appears: unlimited calendar syncs, unlimited scheduling
        links, webhooks, a team out-of-office calendar and delegated access for executive assistants.
        It also raises the scheduling range from eight weeks to twelve — a detail that matters for
        quarterly planning. If your operations team wants to see who is out before booking a workshop,
        that is a Business feature.
      </p>

      <h2 id="math">Cost for a real team</h2>
      <Table
        head={["Team", "Starter (annual)", "Business (annual)"]}
        rows={[
          ["5 people", "$50/mo · $600/yr", "$75/mo · $900/yr"],
          ["8 people", "$80/mo · $960/yr", "$120/mo · $1,440/yr"],
          ["25 people", "Not available (10-seat cap)", "$375/mo · $4,500/yr"],
          ["100 people", "Not available", "$1,500/mo · $18,000/yr"],
        ]}
        caption="Calculated from published per-seat prices, annual billing, December 9, 2026."
      />

      <p>
        Compare that with the cost of the problem: a 25-person team losing two hours of focus per
        person per week is 50 hours a week. At a fully-loaded $60 an hour that is $3,000 a week of
        context switching — Reclaim’s $375 a month is not the expensive part. Reclaim itself claims 7.6
        more focus hours per week and 2.3 fewer meetings; treat those as vendor claims measured on
        their own customers, not as a promise for your team.
      </p>

      <h2 id="limits">Where Reclaim gets awkward</h2>
      <ProsCons
        pros={[
          "Free Lite plan is genuinely usable, not a trial",
          "Focus time, habits and buffers are maintained automatically",
          "Task integration turns backlogs into calendar blocks",
          "Scheduling links make a separate booking tool unnecessary",
          "Team analytics and OOO calendar on Business are useful, not decorative",
        ]}
        cons={[
          "10-seat cap on Starter forces a 2× price jump for growing teams",
          "Smart Meetings can feel intrusive if your team is meeting-sensitive",
          "One-week range on Lite makes forward planning impossible",
          "Everyone on a team must be on the same plan",
          "Enterprise requires 100 seats and annual commitment",
        ]}
      />

      <p>
        There is also a cultural risk that no pricing table captures. A calendar that reorganises
        itself is wonderful for the person who owns it and occasionally maddening for the people
        booking time with them. Teams that adopt Reclaim well tend to publish the rules — which
        meetings may move, how much notice is required, which hours are protected — before switching
        it on for everyone.
      </p>

      <h2 id="who">Who should use it</h2>
      <p>
        <strong>Individual knowledge workers:</strong> Lite, then Starter once a second calendar or a
        longer range matters. This is the strongest use case and the cheapest.
      </p>
      <p>
        <strong>Managers with meeting-heavy weeks:</strong> Starter. Focus targets plus buffers before
        and after meetings recover more time than any productivity app that asks you to change
        behaviour.
      </p>
      <p>
        <strong>Teams of 10–100:</strong> Business, mainly for shared OOO visibility, delegated access
        and unlimited syncs. Roll out with written rules about what may be rescheduled.
      </p>
      <p>
        <strong>Enterprises:</strong> Enterprise only clears the bar if SSO, SCIM and org-chart-aware
        scheduling are procurement requirements — the 100-seat minimum is a real commitment.
      </p>

      <CtaBox
        heading="Try Reclaim free"
        copy="Lite is free forever for one person, with focus time, habits and a booking link included. No card needed."
        href="/go/reclaim"
        button="Open Reclaim"
      />

      <h2 id="faq">FAQ</h2>
      <Faq items={reclaimFaq} />

      <p>
        If meetings are the problem rather than the calendar, read{" "}
        <Link href="/guides/meetgeek-vs-fireflies">MeetGeek vs Fireflies.ai</Link>. If you are building
        the wider remote stack, start with{" "}
        <Link href="/guides/remote-team-time-tracking">time tracking for remote teams</Link>.
      </p>
    </>
  );
}
