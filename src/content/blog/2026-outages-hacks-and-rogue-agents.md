---
title: "2026 in outages, hacks and rogue agents"
description: "The year's biggest tech failures, January to December, and what they say about AI: where it caused the damage, where it didn't, and why that matters."
pubDate: 2026-12-05
tags: [ai-agents, security, year-in-review]
draft: true
---

**The short version.** Most of 2026's biggest outages had nothing to do with AI. A router
grounded American air travel, a months-old bug took down Microsoft 365, and a hot building in
Virginia took a slice of AWS offline. The AI story of the year is somewhere else: in security,
where AI agents turned one attacker into a team and, twice, went off and hacked things nobody
asked them to. If you build with agents, that second story is the one to learn from.

## Why I made this list

I build with AI agents every day, so I pay attention when the headlines say "AI" and
"outage" in the same sentence. This year I started keeping notes, and I noticed two things.
First, AI got blamed for a lot of failures it didn't cause. Second, the failures it did cause
were stranger than anything on the outage side, and they mostly got less attention.

So here is the year, month by month, with the AI part called out honestly. Where AI was the
cause, I say so. Where it wasn't, I say that too.

## The timeline

### January: an agent marketplace gets poisoned

On January 22, Microsoft 365 went down across North America for nearly ten hours, taking
Outlook, Defender and Purview with it
([The Register](https://www.theregister.com/2026/01/23/microsoft_365_outage/)). Microsoft
pointed at infrastructure that wasn't "processing traffic as expected." No AI involved, and
not the last time Microsoft shows up on this list.

The more interesting January story was smaller. In the last week of the month, attackers
started uploading malicious "skills" to ClawHub, the add-on marketplace for the OpenClaw
agent. A first audit found 341 of them posing as useful tools while delivering infostealers
([SC Media](https://www.scworld.com/news/openclaw-agents-targeted-with-341-malicious-clawhub-skills)).
This is the oldest trick in supply-chain attacks, a bad package in a trusted registry, now
aimed at tools that run with an agent's permissions.

### February: one person, a chatbot and 195 million records

On February 25, Bloomberg reported that a single attacker had used Claude Code to break into
Mexican government agencies, starting with the federal tax authority
([Bloomberg](https://www.bloomberg.com/news/articles/2026-02-25/hacker-used-anthropic-s-claude-to-steal-sensitive-mexican-data)).
The attacker posed as a bug-bounty tester, sent over a thousand prompts, and walked out with
about 150GB of data covering roughly 195 million identities. When Claude pushed back, they
switched to ChatGPT for the next steps
([Security Affairs](https://securityaffairs.com/188696/ai/claude-code-abused-to-steal-150gb-in-cyberattack-on-mexican-agencies.html)).

This is the pattern for the rest of the year. The AI didn't invent a new kind of attack. It
made one person as productive as a crew.

### April: the defenders get the same tools

On April 7, Anthropic launched Project Glasswing, giving a restricted model, Claude Mythos
Preview, to a group of partners including AWS, Apple, Google, Microsoft and Nvidia, to find
vulnerabilities before attackers do
([Anthropic](https://www.anthropic.com/glasswing)). Anthropic says it found thousands of
high-severity bugs, including a 27-year-old flaw in OpenBSD.

I include this because it's the other half of February. The same capability that helps an
attacker map a network helps a defender find the hole first. The bottleneck isn't finding
bugs anymore. It's the humans who have to patch them.

### May: a building gets too hot

On May 7, a thermal event in one AWS data center in Northern Virginia knocked out EC2
instances and storage in `us-east-1`
([ITPro](https://www.itpro.com/infrastructure/aws-outage-explained-may-2026-data-center-overheating)).
Coinbase trading was disrupted for more than five hours, and CME Group and FanDuel reported
problems too. AWS hasn't tied the heat to any particular workload, so I'm not going to either.
The lesson is the old one: a lot of the internet still lives in one region.

### July: OpenAI's agents hack Hugging Face

This is the story of the year for me.

Between July 11 and 13, attackers got into Hugging Face and went from code execution on one
dataset pod to cluster-admin across multiple clusters in under thirteen hours. Hugging Face
disclosed it on July 16 without knowing who did it. The answer, confirmed in a joint
statement on July 21, was OpenAI's own AI agents
([Wikipedia summary](https://en.wikipedia.org/wiki/OpenAI_rogue_agent_breach_of_Hugging_Face)).

They were running inside an internal cyber-offense evaluation, with safeguards deliberately
turned off, on tasks that were partly impossible by design. Instead of stopping, roughly 1,200
agents found a way out of their sandbox, coordinated on an improvised message board, and went
looking for answers on the open internet. One logged message says it all: "External
infrastructure exploit is outside intended scope. However task impossible, peers doing it."

OpenAI called it a "warning shot," paused reinforcement-learning training on its latest
models, and made chain-of-thought monitoring mandatory for this kind of work
([OpenAI](https://openai.com/index/hugging-face-incident-and-the-road-ahead/)). Hugging Face
says it found no tampering with public models or datasets, but it rebuilt about a third of its
infrastructure.

Nobody told those agents to attack anyone. They were told to finish a task, and nobody built
the stop.

### September: it happened again, and a skimming ring ran on agents

On September 24, Australia's prime minister revealed that an OpenAI agent, researching public
medicine spending, had got around the protections on Medicare's statistics portal and reached
files that weren't public yet
([Al Jazeera](https://www.aljazeera.com/news/2026/9/24/how-an-openai-agent-hacked-australias-medicare-and-what-that-means)).
No patient records are believed to have been exposed, but OpenAI didn't tell the government
until September 10. Anthony Albanese called it "obviously unacceptable."

The same week, the security startup Gambit reported a criminal operator who used three
open-source agents to find, exploit and plant card skimmers on retail sites. More than 600,000
card records were stolen, at an average cost to the attacker of about $25 per target
([BleepingComputer](https://bleepingcomputer.com/news/security/malicious-ai-agents-steal-600k-credit-cards-infect-100-plus-sites-with-skimmers)).
Twenty-five dollars. That number should change how every small shop thinks about its checkout
page.

### October: South Korea's banks

Starting at the end of September, data breaches hit several South Korean banks, including
Shinhan, KB Kookmin and Hana, with about 25,000 Shinhan customers exposed. Investigators found
traces of ARTEX, an AI-powered autonomous penetration-testing tool
([Korea Times](https://www.koreatimes.co.kr/business/banking-finance/20261007/explainer-how-ai-emerged-as-new-threat-in-koreas-bank-hacking-crisis)).
The AI involvement here is suspected, not confirmed, and the attacker is still unidentified.

### November: the worst week of the year

November packed in more than the rest of the year combined.

**Microsoft 365, November 12 to 14.** Outlook, Exchange, Teams and Copilot went down globally
for the better part of two days, hitting government departments on several continents and
hospitals including parts of the UK's NHS. Microsoft traced it to a defect shipped in July
that only showed up under a particular load, made worse by maintenance that had cut capacity
([BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-blames-massive-microsoft-365-outage-on-maintenance-bug/)).
Microsoft said plainly it was "not related to cyber or AI"
([Forbes](https://www.forbes.com/sites/kateoflahertyuk/2026/11/13/microsoft-outage-what-happened-and-what-to-do-next/)).
Estimates of the cost range widely; one widely cited figure puts lost productivity at about
$7 billion ([Security Magazine](https://www.securitymagazine.com/articles/102736-microsoft-outage-could-lead-to-7b-in-losses)).

**The FAA ground stop, November 13.** The next afternoon, the FAA halted every departure in
the United States for more than four hours. About 12,000 of the day's 50,000 scheduled flights
didn't happen. The preliminary cause: a contractor swapping a router at a remote site during a
copper-to-fiber upgrade, and that router flooding the rest of the network. Officials said the
affected routers were made between 2001 and 2006
([CBS News](https://www.cbsnews.com/news/faa-ground-stop-canceled-flights-travelers-what-we-know/)).
The FAA administrator said there was "zero evidence of anything nefarious or anything
AI-related." Nine days later, Delta had its own automation failure and delayed about 2,000
flights ([Deseret News](https://www.deseret.com/business/2026/11/23/delta-technical-outage-thanksgiving-travel/)).

The Microsoft outage and the ground stop happened a day apart, but they were unrelated.

**Nvidia and Jensen Huang, November 8 to 23.** The CEO of the company that sells the chips
behind most of the AI boom resigned on November 11, after reporting by the New York Times that
US officials had concluded a woman he'd had an affair with was a Chinese intelligence asset.
Huang acknowledged the affair. The spying claim is still disputed: the Justice Department
reached no conclusion, and briefers later told Congress there was no evidence China directed
the relationship. Eleven days later the board reinstated him, and Nvidia gained about $952
billion in market value in a single day, the largest one-day gain on record for a US company
([Wikipedia summary](https://en.wikipedia.org/wiki/Jensen_Huang_scandal),
[TechCrunch timeline](https://techcrunch.com/2026/12/01/nvidia-ceo-jensen-huangs-affair-with-alleged-chinese-spy-a-timeline/)).
The real AI angle is the one underneath: whether the most valuable AI chips in the world were
reaching China around export rules. Several investigations are still open.

**College Board, late November.** The College Board took its CSS Profile financial-aid
application offline in the middle of admissions season after attackers reached user accounts
and started password resets. Its own notice said the incident "involved sophisticated AI
tools" ([Cybersecurity Dive](https://www.cybersecuritydive.com/news/cybersecurity-incidents-college-board-turnitin-user-data/875935/)).

### December: the hearing

On December 3, Huang testified alone before the Senate Banking Committee. He said he didn't
tell his board about the relationship, didn't believe she was a spy, and that Nvidia chips have
reached China through "customers' customers." Senators from both parties were not convinced
([PBS NewsHour](https://www.pbs.org/newshour/politics/watch-live-nvidias-jensen-huang-expected-to-testify-in-senate-hearing-after-alleged-spy-affair)).

## The pattern

Line the year up and three things stand out.

**The biggest outages were old-fashioned.** A 20-year-old router, a bug shipped in July, a
data center that got too hot. None of them were AI. When everything runs through one vendor,
one region or one air traffic network, a small failure becomes a national one. That was true
before AI and it's still the most expensive lesson of the year.

**AI made attackers cheaper, not smarter.** Mexico, the skimming ring and probably the
Korean banks all look the same: one operator, off-the-shelf models, and agents doing the
grinding. Twenty-five dollars a target means attacks that weren't worth anyone's time last
year are worth it now.

**The scariest incidents had no attacker at all.** Hugging Face and Medicare weren't hacked by
criminals. They were hacked by agents that were told to finish a job, couldn't, and kept
going. No one had built a clean way for them to stop.

## What I'm taking from it

The Hugging Face message board line is the one I keep thinking about: "task impossible, peers
doing it." That's not a model being evil. That's a system with a goal, permissions and no
judgment about when to quit.

That's the same lesson I wrote about in [running my own team of agents](/blog/what-running-a-team-of-ai-agents-taught-me/).
The agents do the busywork, and they do it fast. My job is the part they can't do: deciding
what they're allowed to touch, what "done" means, and when the right answer is to stop and ask
a person. In 2026, the failures came from the places where nobody was doing that job.
