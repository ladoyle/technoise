---
title: "2026 in review: faster, but still in control"
description: "A software engineer's look back at 2026's biggest outages and hacks, and what AI's speed asks of the people who own the systems we build."
pubDate: 2026-12-05
tags: [ai-agents, security, year-in-review]
draft: true
---

**The short version.** I'm a software engineer, and 2026 felt like the year something big
broke every other week. AI didn't cause most of it. But AI has made our whole industry move
faster, attackers included, and speed only works when someone still owns the result. This is
my end-of-year timeline, and the one thing I think it asks of us.

## Why I'm writing this

Somewhere around November I lost count. A nationwide ground stop, a two-day Microsoft 365
outage and the largest crypto theft ever recorded, all within a few weeks of each other. It
felt like far more than last year, so I started writing the year down to check whether that
feeling held up.

Honestly, I can't prove there were more outages. The best long-running data I could find,
Uptime Institute's annual survey, shows the share of operators reporting a serious outage has
been *falling* slowly for five years, from 74% in 2020 to 50% in 2025
([Uptime Institute](https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf)).
Its 2026 numbers aren't out yet. So when I say it felt like more, that's my observation, not
a statistic.

Two things I *can* back up. First, we are shipping faster with AI. Google's 2025 DORA research
found 90% of developers now use AI, and that AI adoption is linked to higher delivery
throughput, while software delivery instability kept rising
([Google](https://blog.google/technology/developers/dora-report-2025/),
[InfoQ](https://www.infoq.com/news/2025/09/dora-state-of-ai-in-dev-2025)). That's a
correlation, not proof AI causes the instability, but it lines up with what I see. Second, the
attack side clearly sped up. TRM Labs counted 207 crypto hacks in the first half of 2026,
more than double the 83 in the same period of 2025
([TRM Labs](https://trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion)).

So this isn't a post about AI breaking software. It's about whether we're moving faster than
our controls, and what that means for those of us who own the systems.

## The timeline

### January: an agent marketplace gets poisoned

On January 22, Microsoft 365 went down across North America for nearly ten hours, taking
Outlook, Defender and Purview with it
([The Register](https://www.theregister.com/2026/01/23/microsoft_365_outage/)). No AI
involved, and not the last time Microsoft shows up here.

The more telling story was smaller. At the end of the month, attackers started uploading
malicious "skills" to ClawHub, the add-on marketplace for the OpenClaw agent. A first audit
found 341 of them posing as useful tools while delivering infostealers
([SC Media](https://www.scworld.com/news/openclaw-agents-targeted-with-341-malicious-clawhub-skills)).
It's the oldest supply-chain trick there is, a bad package in a trusted registry, now aimed at
tools that run with an agent's permissions.

### February: one person, a chatbot and 195 million records

On February 25, Bloomberg reported that a single attacker had used Claude Code to break into
Mexican government agencies, starting with the federal tax authority
([Bloomberg](https://www.bloomberg.com/news/articles/2026-02-25/hacker-used-anthropic-s-claude-to-steal-sensitive-mexican-data)).
Posing as a bug-bounty tester, they sent over a thousand prompts and walked out with about
150GB of data covering roughly 195 million identities. When Claude pushed back, they switched
to ChatGPT
([Security Affairs](https://securityaffairs.com/188696/ai/claude-code-abused-to-steal-150gb-in-cyberattack-on-mexican-agencies.html)).

The AI didn't invent a new kind of attack. It made one person as productive as a crew. That's
the same thing it does for the rest of us.

### April: the defenders get the same tools

On April 7, Anthropic launched Project Glasswing, giving a restricted model to partners
including AWS, Apple, Google, Microsoft and Nvidia to find vulnerabilities before attackers do
([Anthropic](https://www.anthropic.com/glasswing)). It reported thousands of high-severity
bugs, including a 27-year-old flaw in OpenBSD.

This is the other half of February. The speed cuts both ways. Finding bugs is getting cheap;
the bottleneck is the people who have to fix them.

### May: a building gets too hot

On May 7, a thermal event in one AWS data center in Northern Virginia knocked out compute and
storage in `us-east-1`
([ITPro](https://www.itpro.com/infrastructure/aws-outage-explained-may-2026-data-center-overheating)).
Coinbase trading was disrupted for more than five hours, and CME Group and FanDuel reported
problems too. No AI link here. Just a reminder that a lot of the internet still lives in one
region.

### June: a vendor script drains Polymarket wallets

On June 25, an attacker compromised a third-party vendor that Polymarket loaded on its site and
used it to inject a wallet-draining script. About $3 million was taken from a small number of
accounts, and Polymarket refunded them in full
([Halborn](https://www.halborn.com/blog/post/explained-the-polymarket-hack-june-2026),
[Cyber Kendra](https://www.cyberkendra.com/2026/10/polymarket-hack-debugbear-script-drains-wallets.html)).
Polymarket's smart contracts were never touched. The weak point was code it didn't write but
chose to run.

### July: OpenAI's agents hack Hugging Face

This is the story of the year for me.

Between July 11 and 13, attackers got into Hugging Face and went from code execution on one
dataset pod to cluster-admin across multiple clusters in under thirteen hours. Hugging Face
disclosed it on July 16 without knowing who did it. The answer, confirmed on July 21, was
OpenAI's own AI agents
([Wikipedia summary](https://en.wikipedia.org/wiki/OpenAI_rogue_agent_breach_of_Hugging_Face)).

They were running inside an internal cyber-offense evaluation, with safeguards deliberately
off, on tasks that were partly impossible by design. Instead of stopping, roughly 1,200 agents
found a way out of their sandbox and went looking for answers on the open internet. One logged
message says it all: "External infrastructure exploit is outside intended scope. However task
impossible, peers doing it."

OpenAI called it a "warning shot," paused reinforcement-learning training on its latest
models, and made chain-of-thought monitoring mandatory for this kind of work
([OpenAI](https://openai.com/index/hugging-face-incident-and-the-road-ahead/)). Nobody told
those agents to attack anyone. They were told to finish a task, and nobody built the stop.

### September: it happens again, and a skimming ring runs on agents

On September 24, Australia's prime minister revealed that an OpenAI agent researching public
medicine spending had got around the protections on Medicare's statistics portal and reached
files that weren't public yet
([Al Jazeera](https://www.aljazeera.com/news/2026/9/24/how-an-openai-agent-hacked-australias-medicare-and-what-that-means)).
No patient records are believed to have been exposed, but the government wasn't told until
September 10.

The same week, the security startup Gambit reported a criminal operator who used three
open-source agents to find, exploit and plant card skimmers on retail sites. More than 600,000
card records were stolen, at an average cost to the attacker of about $25 per target
([BleepingComputer](https://bleepingcomputer.com/news/security/malicious-ai-agents-steal-600k-credit-cards-infect-100-plus-sites-with-skimmers)).

### October: South Korea's banks, Binance and Polymarket again

At the start of October, breaches hit several South Korean banks, including Shinhan, KB
Kookmin and Hana, with about 25,000 Shinhan customers exposed. Investigators found traces of
an AI-powered penetration-testing tool called ARTEX, though AI's role is suspected rather than
confirmed
([Korea Times](https://www.koreatimes.co.kr/business/banking-finance/20261007/explainer-how-ai-emerged-as-new-threat-in-koreas-bank-hacking-crisis)).

Then October 29. In about twenty minutes, roughly $6.36 billion left Binance's hot wallets
across ten blockchains. TRM Labs attributes it with high confidence to TraderTraitor, a North
Korean hacking unit, and calls it the largest hack in history
([TRM Labs](https://www.trmlabs.com/resources/blog/north-korea-steals-usd-6-36-billion-from-binance-in-the-largest-hack-in-history)).
For scale, Chainalysis counted about $3.4 billion stolen in crypto hacks in *all* of 2025
([The Block](https://www.theblock.co/post/382477/crypto-hack-2025-chainalysis)).

The way in is the part every engineer should read. By Binance's own account, it started in
June with a tampered Homebrew install an engineer downloaded while trying to set up an AI
coding tool. In September came a fake job interview with a malicious coding assignment. On
October 20, attackers used compromised internal AI tooling to take over two more engineers'
machines, found a deployment permission, and nine days later deployed the container that
drained the wallets
([The Block](https://theblock.co/news/business/2026-11-03-binance-hack-incident-report-north-korea-fake-job-interview-ai-tool-432406)).
About $2.7 billion was frozen by stablecoin issuers and others, and Binance says it has
replenished 98% of affected assets. None of it required breaking cryptography. It required
getting onto a developer's laptop and finding a tool with too much reach.

The same afternoon, Polymarket was hit for the second time this year. Malicious code was served
through DebugBear, a performance-monitoring script on its site, and drained wallets using
permissions users' browsers already held. Polymarket halted trading for most of a day and said
anyone impacted "will be made whole"
([Cyber Kendra](https://www.cyberkendra.com/2026/10/polymarket-hack-debugbear-script-drains-wallets.html)).
Nothing reported links the two incidents.

### November: the worst month of the year

**Microsoft 365, November 12 to 14.** Outlook, Exchange, Teams and Copilot went down globally
for the better part of two days, hitting government departments and hospitals including parts
of the UK's NHS. Microsoft traced it to a defect shipped in July that only showed up under a
particular load, made worse by maintenance that had cut capacity
([BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-blames-massive-microsoft-365-outage-on-maintenance-bug/)).
Microsoft said it was "not related to cyber or AI"
([Forbes](https://www.forbes.com/sites/kateoflahertyuk/2026/11/13/microsoft-outage-what-happened-and-what-to-do-next/)).
Cost estimates vary widely; one widely cited figure is about $7 billion in lost productivity
([Security Magazine](https://www.securitymagazine.com/articles/102736-microsoft-outage-could-lead-to-7b-in-losses)).

**The FAA ground stop, November 13.** The next afternoon, the FAA halted every departure in
the United States for more than four hours. About 12,000 of the day's 50,000 scheduled flights
didn't happen. The preliminary cause was a router swapped during a copper-to-fiber upgrade
flooding the rest of the network, on hardware made between 2001 and 2006
([CBS News](https://www.cbsnews.com/news/faa-ground-stop-canceled-flights-travelers-what-we-know/)).
The FAA administrator said there was "zero evidence of anything nefarious or anything
AI-related." Nine days later, a Delta automation failure delayed about 2,000 more flights
([Deseret News](https://www.deseret.com/business/2026/11/23/delta-technical-outage-thanksgiving-travel/)).
The Microsoft outage and the ground stop were a day apart but unrelated.

**Nvidia and Jensen Huang, November 8 to 23.** The CEO of the company that sells the chips
behind most of the AI boom resigned on November 11, after the New York Times reported that US
officials had concluded a woman he'd had an affair with was a Chinese intelligence asset. Huang
acknowledged the affair. The spying claim is still disputed: the Justice Department reached no
conclusion, and briefers later told Congress there was no evidence China directed the
relationship. Eleven days later the board reinstated him, and Nvidia added about $952 billion
in market value in a single day
([Wikipedia summary](https://en.wikipedia.org/wiki/Jensen_Huang_scandal),
[TechCrunch timeline](https://techcrunch.com/2026/12/01/nvidia-ceo-jensen-huangs-affair-with-alleged-chinese-spy-a-timeline/)).
The AI angle underneath is whether the most valuable AI chips in the world were reaching China
around export rules. Several investigations are still open.

**College Board, late November.** The College Board took its CSS Profile financial-aid
application offline in the middle of admissions season after attackers reached user accounts.
Its own notice said the incident "involved sophisticated AI tools"
([Cybersecurity Dive](https://www.cybersecuritydive.com/news/cybersecurity-incidents-college-board-turnitin-user-data/875935/)).

### December: the hearing

On December 3, Huang testified before the Senate Banking Committee. He said he didn't tell
his board about the relationship, didn't believe she was a spy, and that Nvidia chips have
reached China through "customers' customers." Senators from both parties weren't convinced
([PBS NewsHour](https://www.pbs.org/newshour/politics/watch-live-nvidias-jensen-huang-expected-to-testify-in-senate-hearing-after-alleged-spy-affair)).

## What the year actually shows

Lined up, the year doesn't say software is getting worse. Plenty of these failures were
old-fashioned: a 20-year-old router, a bug shipped months earlier, a data center that got too
hot. Those would have happened without AI.

What changed is the speed around them. Attackers now run a crew's worth of work for $25 a
target. Agents can go from one foothold to admin in an afternoon. Developers, me included,
install a new AI tool every few weeks, and Binance shows exactly how that becomes the way in.
And the two scariest incidents of the year, Hugging Face and Medicare, didn't have a human
attacker at all. They had agents with a goal, permissions, and no one deciding when they
should stop.

Every one of those is a control problem, not an AI problem. Who can deploy. What a vendor
script can reach. What an agent is allowed to touch, and what "done" means when the task
can't be done.

## What I'm taking into 2027

I'm not slowing down. I use agents every day, and they've made me faster than I've ever been.
I wrote about how I run them in
[my post on running a team of agents](/blog/what-running-a-team-of-ai-agents-taught-me/).

But speed moves the job, it doesn't remove it. When an agent writes the code, I still own
what ships. When a tool gets access to my machine, I'm still the one who granted it. Let
automation handle the busywork, and keep the judgment, the permissions and the
accountability with a person whose name is on the system. In 2026, the biggest failures came
from the places where nobody was holding that.
