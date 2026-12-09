import Link from "next/link";
import { Callout, CtaBox, Faq, ProsCons, Table, Verdict } from "@/components/ui";

export const makeVsZapierFaq = [
  {
    q: "Is Make cheaper than Zapier?",
    a: "At list prices, yes for most multi-step workflows. Make charges one credit per module action, so a three-step scenario costs three credits per run; Zapier charges one task per successful action after the trigger. On a 5,000-run, three-step workflow, Make’s 20,000-credit Core plan is $16 a month billed yearly, while Zapier needs its 10,000-task Professional tier at $129 a month billed yearly.",
  },
  {
    q: "Does Zapier have a free plan?",
    a: "Yes. Zapier Free includes 100 tasks a month and two-step Zaps only, which is enough for a single trigger-action pair but not for multi-step workflows. Make Free includes 1,000 credits a month, two active scenarios and a 15-minute minimum interval.",
  },
  {
    q: "Which platform has more integrations?",
    a: "Zapier advertises 10,000+ app integrations; Make advertises 3,500+ native apps plus custom apps for anything with an API. Zapier wins on breadth of long-tail apps, while Make’s coverage of core business apps is comparable.",
  },
  {
    q: "Can both platforms build AI agents?",
    a: "Yes. Make ships AI Agents where you set goals, tools and limits and can watch the reasoning, plus an MCP server that lets Claude, ChatGPT or Gemini build and run automations. Zapier offers Zapier Agents, AI by Zapier steps and a Zapier MCP connector, and its Next Gen Zaps can be assembled by an AI agent and then maintained by Zapier.",
  },
  {
    q: "Do credits or tasks roll over?",
    a: "Make credits expire at the end of the billing term, and extra credit bundles expire after one month on monthly plans or at the end of the year on annual Pro and Teams plans. Zapier tasks reset every month even on annual billing; unused tasks do not roll over.",
  },
  {
    q: "Which is easier for a non-technical team?",
    a: "Zapier’s linear Zap editor is faster to learn for two- or three-step automations, and its AI agent can build a Zap from a sentence. Make’s canvas is more powerful but asks you to think in modules, bundles and routers, which usually means a short learning curve before the payoff.",
  },
];

export function MakeVsZapier() {
  return (
    <>
      <p>
        Make and Zapier solve the same problem from opposite directions. Zapier built a
        ten-thousand-app connector library and a deliberately linear editor; Make built a visual
        canvas where a workflow looks like a flowchart and every module is a node you can branch,
        loop or wrap in an error handler. In 2026 both have added AI agents, and both now bill in
        units that punish different habits.
      </p>
      <p>
        The pricing pages look similar at the entry point — around $9 to $20 a month — which is
        exactly why teams get surprised three months in. Below is what each plan actually includes,
        what one run costs on each platform, and the workloads where the gap stops being academic.
      </p>

      <Verdict
        headline="Zapier is the better default for short workflows and small teams. Make is the better buy the moment your scenarios get long or your volume gets real."
        left={{
          title: "Pick Make if you…",
          items: [
            "Run multi-step scenarios where each run touches several modules",
            "Need branching, iteration and error handling on one canvas",
            "Want per-run costs that stay flat as volume grows",
            "Are comfortable with a one-week learning curve",
          ],
        }}
        right={{
          title: "Pick Zapier if you…",
          items: [
            "Need a long-tail app that Make does not cover",
            "Want an AI agent to build and maintain the Zap for you",
            "Keep workflows to two or three steps",
            "Need Team or Enterprise admin controls out of the box",
          ],
        }}
      />

      <h2 id="pricing">Pricing, side by side</h2>
      <p>
        Make sells credits; Zapier sells tasks. Both publish monthly and annual prices, and both
        charge less per unit as you buy more. The tables below are the published USD list prices we
        read on December 9, 2026.
      </p>

      <h3>Make plans</h3>
      <Table
        head={["Plan", "Monthly", "Annual (per month)", "Credits / month", "Active scenarios"]}
        rows={[
          ["Free", "$0", "$0", "1,000", "2"],
          ["Core", "$10.59", "$9", "10,000", "Unlimited"],
          ["Pro", "$18.82", "$16", "10,000", "Unlimited"],
          ["Teams", "$34.12", "$29", "10,000", "Unlimited"],
          ["Enterprise", "Custom", "Custom", "Custom", "Unlimited"],
        ]}
        caption="Source: make.com pricing page and its published plan API, read December 9, 2026. All tiers can buy extra credit blocks; annual Pro and Teams plans sell credits in yearly bundles."
      />

      <p>
        Two things trip people up in that table. First, the three paid tiers all start at 10,000
        credits — the extra money buys features and scale rather than volume, so a team that needs
        more credits moves up the credit ladder inside its own tier instead of jumping to the next
        plan. Second, Make prices differently by region, so the numbers you see on your own screen
        may be a few dollars higher than the ones above.
      </p>

      <h3>Zapier plans</h3>
      <Table
        head={["Plan", "Entry price (annual / monthly)", "Tasks included", "Notes"]}
        rows={[
          ["Free", "$0", "100", "Two-step Zaps only"],
          ["Professional", "$19.99 / $29.99", "750", "Multi-step, webhooks, premium apps"],
          ["Professional", "$49 / $73.50", "2,000", "Live chat support starts here"],
          ["Professional", "$129 / $193.50", "10,000", "—"],
          ["Team", "$69 / $103.50", "2,000", "25 users, shared Zaps and connections, SAML SSO"],
          ["Team", "$169 / $253.50", "10,000", "—"],
          ["Enterprise", "Custom", "Custom", "Unlimited users, SCIM, app controls"],
        ]}
        caption="Source: zapier.com/pricing, read December 9, 2026. Zapier sells task tiers from 750 up to 2,000,000 tasks a month; the rows above are the tiers most teams land on."
      />

      <Callout title="Both free plans are real, but they answer different questions">
        <p>
          Zapier Free is a test drive: 100 tasks and two-step Zaps. Make Free is closer to a
          production sandbox for one small workflow: 1,000 credits, two active scenarios, and a
          15-minute minimum interval. If you want to keep a hobby automation running forever, Make’s
          free tier goes further.
        </p>
      </Callout>

      <h2 id="billing-units">Credits vs tasks: the only difference that matters</h2>
      <p>
        Neither company charges per “automation.” They charge per unit of work, and the definitions
        are not symmetrical.
      </p>

      <h3>Make: one credit per module action</h3>
      <ul>
        <li>
          Every module that reads, searches, creates, updates, deletes or transforms data consumes
          credits — including the trigger check, even when it finds nothing new.
        </li>
        <li>
          Actions that process many records consume per bundle: updating ten rows through one module
          is ten credits, not one.
        </li>
        <li>Routers and error-handler modules (Rollback, Break, Resume, Commit, Ignore) are free.</li>
        <li>Credits expire at the end of the billing term, and unused extra bundles expire too.</li>
      </ul>

      <h3>Zapier: one task per successful action</h3>
      <ul>
        <li>Triggers, polling, filters, paths, formatter steps and other built-ins cost zero tasks.</li>
        <li>A successful action step costs one task; failed actions are not counted.</li>
        <li>Most AI and code steps cost one task, but heavier model tiers and tool calls cost more.</li>
        <li>
          Overage is billed at 2.5× the base rate on monthly plans and 1.25× on annual plans, capped
          at 3× your allowance unless you turn pay-per-task off.
        </li>
      </ul>

      <p>
        So the same workflow does not cost the same number of units. A three-step Zap — trigger,
        format the data, write the row — bills as two tasks. The identical Make scenario bills as
        three credits, because Make charges for the trigger check. Where Make pulls ahead is
        price-per-unit: credits cost a fraction of a cent, while Zapier’s entry tier works out to
        roughly 2.7 cents per task.
      </p>

      <h2 id="cost-math">The same workflow, priced on both</h2>
      <p>
        Here is the arithmetic that decides most purchases. Three workflows, quoted at annual list
        prices, assuming one trigger plus the stated number of action steps.
      </p>
      <Table
        head={["Workload", "Make", "Zapier", "Difference"]}
        rows={[
          [
            "1,000 runs · 2 steps",
            "2,000 credits → Core 10k, $9/mo ($108/yr)",
            "1,000 tasks → Pro 1,500, $39/mo ($468/yr)",
            "Make is $360/yr cheaper",
          ],
          [
            "5,000 runs · 3 steps",
            "15,000 credits → Core 20k, $16/mo ($192/yr)",
            "10,000 tasks → Pro 10k, $129/mo ($1,548/yr)",
            "Make is $1,356/yr cheaper",
          ],
          [
            "50,000 runs · 3 steps",
            "150,000 credits → Core 150k, $99/mo ($1,188/yr)",
            "100,000 tasks → Pro 100k, $489/mo ($5,868/yr)",
            "Make is $4,680/yr cheaper",
          ],
        ]}
        caption="List prices, annual billing, December 9, 2026. Assumes one trigger and the stated number of action steps, no extra credit bundles and no task overage."
      />

      <p>
        That is a stark table, and it is also the honest one: Zapier’s pricing is built for teams
        who value setup speed and app coverage over unit cost, and its own published rate card says
        so. The table swings the other way in two situations. If your workflow is mostly built-in
        tools — formatting, filtering, paths — Zapier charges nothing for those steps, so its task
        count can be far lower than the run count. And if your Make scenarios loop over rows, one
        run can burn dozens of credits, which is exactly the mistake that produces the
        “Make got expensive” posts on Reddit.
      </p>

      <Callout title="Model your own worst case" warn>
        <p>
          Take your busiest workflow and count modules, not runs. If a Make scenario iterates over
          100 rows through four modules, that is roughly 400 credits per run — a number that turns a
          $16 plan into a $99 plan fast. On Zapier, count only the action steps that succeed.
        </p>
      </Callout>

      <h2 id="builder">Builder and debugging experience</h2>
      <p>
        Make’s canvas is the reason people stay. You can see a whole process at once, fan out with
        routers, iterate over arrays, aggregate results, and bolt an error handler onto the exact
        module that fails. Custom JavaScript or Python modules handle the parts a no-code step cannot.
        The cost is cognitive: newcomers need a session or two before “bundle” and “iterator” stop
        being abstract words, and the mobile experience is not something anyone serious uses.
      </p>
      <p>
        Zapier’s editor is one vertical column: trigger at the top, steps below it. That constraint
        makes a two-step automation take about four minutes, and it makes a twelve-step automation
        feel like a phone tree. In 2026 the editor is no longer the only way in — you can describe the
        workflow to Claude or ChatGPT through Zapier’s MCP connector, watch it build and test the Zap,
        then approve it. Zapier’s Workflow Manager records every run step by step, diagnoses failures
        and proposes fixes you can allow automatically.
      </p>

      <h2 id="ai">AI agents and MCP in 2026</h2>
      <p>
        Make’s AI story is “agents inside the canvas.” You give an agent a goal, a set of tools drawn
        from your connected apps, and limits on what it may spend or touch, then watch its reasoning
        in the run log. It sits alongside MCP: point Claude, ChatGPT or Gemini at Make’s MCP server and
        they can build and run automations from the chat window. Make says 500,000+ teams build on the
        platform, and its compliance page lists GDPR, SOC 2 Type II and SOC 3.
      </p>
      <p>
        Zapier’s story is “agents that build and maintain Zaps.” The company calls the result fluid
        determinism: a workflow can start as fixed steps, add an AI step where judgement is needed,
        and later have Zapier suggest replacing a repetitive AI step with a cheaper deterministic one.
        Zapier MCP connects its 10,000+ apps to external agents, and its own Agents product runs
        multi-step work with your tools and instructions. Team and Enterprise add SAML SSO, shared
        connections, SCIM and app controls.
      </p>

      <h2 id="integrations">Integration coverage</h2>
      <p>
        Zapier advertises 10,000+ apps; Make advertises 3,500+ native apps plus custom apps for
        anything with a public API. The headline gap is mostly long-tail SaaS: niche CRMs, regional
        payment processors, vertical tools with ten customers. For the core stack — Google Workspace,
        Microsoft 365, Slack, HubSpot, Salesforce, Notion, Airtable, Shopify, Stripe — both are solid,
        and Make’s modules are often deeper: more triggers, more fields, better pagination.
      </p>

      <h2 id="teams">Teams, governance and scaling</h2>
      <p>
        Make’s Teams plan is the multi-user tier: seats for a whole team, role-based access and shared
        work, while Enterprise adds organization-level governance. Make lists GDPR, SOC 2 Type II and
        SOC 3 compliance, with SSO, role-based access and audit logs on its site. Zapier’s Team plan
        covers 25 users with shared Zaps, folders and app connections plus SAML SSO; Enterprise
        removes the user cap and adds SCIM provisioning, advanced admin permissions, app controls and
        observability. Both companies now sell to IT as much as to ops, and both will ask you to talk
        to sales above a certain volume.
      </p>

      <h2 id="who">Who should pick which</h2>
      <p>
        <strong>Solo operator or a team of two:</strong> start on Make Core. At $9 a month billed
        yearly you get unlimited scenarios and 10,000 credits, which covers most personal automation
        stacks without a usage conversation. If you only ever build trigger-action pairs, Zapier Free
        or Professional is less friction.
      </p>
      <p>
        <strong>Growth or RevOps team with 10+ workflows:</strong> run your three busiest workflows
        through the table above. If they are long and high-volume, Make’s unit economics win by an
        order of magnitude. If they lean on a niche app that only Zapier supports, budget for Zapier
        Team and accept the per-task cost.
      </p>
      <p>
        <strong>Enterprise with procurement involved:</strong> both can pass a security review, and
        the decision usually comes down to which admin model your IT team prefers — Make’s
        organization-level governance versus Zapier’s app controls and SCIM provisioning.
      </p>

      <CtaBox
        heading="Try Make free — 1,000 credits, no card"
        copy="The free plan is enough to rebuild one real scenario and see your own credit burn before you commit to a tier."
        href="/go/make"
        button="Open Make"
        secondary={{ href: "/go/zapier", label: "Or try Zapier free" }}
      />

      <h2 id="faq">FAQ</h2>
      <Faq items={makeVsZapierFaq} />

      <p>
        Related reading:{" "}
        <Link href="/guides/elevenlabs-review-pricing">ElevenLabs pricing, credit by credit</Link> and{" "}
        <Link href="/guides/remote-team-time-tracking">
          how time tracking fits a remote team stack
        </Link>
        .
      </p>
    </>
  );
}
