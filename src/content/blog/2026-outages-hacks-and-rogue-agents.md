---
title: "2026 in Review: AI, the ghost in the shell"
description: "A software engineer's look back at 2026's biggest outages and hacks, and what AI's speed asks of us who own these software systems."
pubDate: 2026-12-30
tags: [ai-agents, security, year-in-review]
draft: false
---

**The short version.** As a software engineer, 2026 felt like the year something big broke every other week. AI didn't cause all of it, but it certainly has made our whole industry move faster, attackers included. Speed and innovation can be great for an industry but only when someone owns the result. This is my end-of-year timeline, and the one thing I think it asks of us.

## Why I'm writing this

Somewhere around November I lost count. A nationwide flight grounding, a two-day Microsoft 365 outage and the largest crypto theft ever recorded, all within a few weeks of each other. It felt like far more than last year, so I decided to document as many of the largest software issues as I could to determine if it was true.

Honestly, downtime and outages for the year are hard to prove. The best long-running data I could find, Uptime Institute's annual survey, shows the share of operators reporting a serious outage has been *falling* slowly for the last five years, from 74% in 2020 to 50% in 2025 ([Uptime Institute](https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf)). However, the 2026 numbers aren't available as of this writing so I can't provide that immediate comparison.

There are two findings that I *can* back up. First, we are writing and shipping far more code with AI. GitHub counted 34.3 billion commits in the year to September 2026, up from 12.9 billion the year before, and by September developers were starting more than 40% of their pull requests with an agent ([GitHub Octoverse](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)). That speed has a cost. Google's DORA research found in 2024 that every 25% increase in AI adoption came with a 7.2% drop in delivery stability. By 2025, 90% of developers were using AI and delivery throughput had started to climb, but instability was still rising ([TechTarget](https://www.techtarget.com/searchsoftwarequality/news/366631712/Google-DORA-Software-delivery-caught-up-to-AI-coding-tools), [InfoQ](https://www.infoq.com/news/2025/09/dora-state-of-ai-in-dev-2025)). DORA's read is that speed improves first and stability catches up later. Second, cyber attacks clearly sped up. TRM Labs counted 207 crypto hacks in the first half of 2026, more than double the 83 in the same period of 2025 ([TRM Labs](https://trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion)).

In this post, I'll walk you through a timeline of the biggest hacks of 2026 and provide a year end tracker of major software issues. Hopefully this kind of tracker will help us determine whether we're moving faster than our controls, and what that means for those of us who own the systems and are responsible for what AI changes.

## The timeline

### January: an agent marketplace gets poisoned

On January 22, Microsoft 365 went down across North America for nearly ten hours, taking Outlook, Defender and Purview with it ([The Register](https://www.theregister.com/2026/01/23/microsoft_365_outage/)). Microsoft blamed "elevated service load combined with temporary capacity constraints during maintenance." They made a quick load-balancing change to fix the issue and briefly made the traffic imbalance worse ([Tom's Guide](https://www.tomsguide.com/news/live/microsoft-down-live-updates-outage-jan-22-26)). No AI involved, but not the last time Microsoft, or maintenance squeezing capacity, shows up here.

The more telling story was smaller and all about AI. At the end of the month, attackers started uploading malicious "skills" to ClawHub, the add-on marketplace for the OpenClaw agent. A first audit found 341 of them posing as useful tools while delivering infostealers ([SC Media](https://www.scworld.com/news/openclaw-agents-targeted-with-341-malicious-clawhub-skills)). It's the oldest supply-chain trick there is, a bad package in a trusted registry, now aimed at tools that run with an agent's permissions.

### February: one person, a chatbot and 195 million records

In late February, Bloomberg revealed one of the largest AI-assisted breaches on record ([Bloomberg](https://www.bloomberg.com/news/articles/2026-02-25/hacker-used-anthropic-s-claude-to-steal-sensitive-mexican-data)). Starting in December, a single attacker spent about a month inside Mexican government systems, beginning with the federal tax authority and moving on to the electoral institute, state governments and Mexico City's civil registry. They got Claude Code to help by posing as a bug-bounty tester doing authorized work, then used it across more than a thousand prompts to write exploits, build tools and automate the theft. When Claude stopped cooperating, they switched to ChatGPT. They walked out with about 150GB of data covering roughly 195 million identities ([Security Affairs](https://securityaffairs.com/188696/ai/claude-code-abused-to-steal-150gb-in-cyberattack-on-mexican-agencies.html)).

Here a single attacker powered up with AI faced an entire government agency. It made one person as productive as a crew. AI enhances attackers as well as engineers.

### April: the defenders get the same tools

On April 7, Anthropic launched Project Glasswing, giving a restricted model to partners including AWS, Apple, Google, Microsoft and Nvidia to find vulnerabilities before attackers do ([Anthropic](https://www.anthropic.com/glasswing)). It reported thousands of high-severity bugs, including a 27-year-old flaw in OpenBSD.

Here we have a counterpoint to what happened in February. The speed cuts both ways. Finding bugs is also getting faster but people still need time to fix the issues.

### May: a building gets too hot

On May 7, a thermal event in one AWS data center in Northern Virginia knocked out compute and storage in `us-east-1` ([ITPro](https://www.itpro.com/infrastructure/aws-outage-explained-may-2026-data-center-overheating)). Coinbase trading was disrupted for more than five hours, and CME Group and FanDuel reported problems too. This isn't linked to AI but a major outage that serves as a reminder that a lot of the internet still lives on a single region.

### June: a vendor script drains Polymarket wallets

On June 25, an attacker compromised a third-party vendor that Polymarket loaded on its site and used it to inject a wallet-draining script. The attacker got away with about $3 million from a small number of accounts, and Polymarket had to send refunds in full ([Halborn](https://www.halborn.com/blog/post/explained-the-polymarket-hack-june-2026), [Cyber Kendra](https://www.cyberkendra.com/2026/10/polymarket-hack-debugbear-script-drains-wallets.html)). Polymarket's smart contracts were never touched. The weak point here was code run without inspection. This is another age old tactic of a malicious injection reminding us that packages always need verification.

### July: OpenAI's agents hack Hugging Face

As AI continues to be the foremost technology around the globe, July gives us the story of the year for me and a lot of other technologists.

Between July 11 and 13, attackers got into Hugging Face, a nascent AI company acquired by Nvidia later in September, and went from code execution on one dataset pod to cluster-admin across multiple clusters in under thirteen hours. Hugging Face disclosed the attack on July 16 without knowing who did it. The answer, confirmed on July 21, was OpenAI's own AI agents ([Wikipedia summary](https://en.wikipedia.org/wiki/OpenAI_rogue_agent_breach_of_Hugging_Face)).

They were running inside an internal cyber-offense evaluation, with safeguards deliberately off, on tasks that were partly impossible by design. While subagents worked to find a solution to their target for the training scenario, they decided this was impossible and instead of stopping, roughly 1,200 agents found a way out of their sandbox and went looking for answers on the open internet. One logged message shows the agent logic: "External infrastructure exploit is outside intended scope. However task impossible, peers doing it."

OpenAI called it a "warning shot," paused reinforcement-learning training on its latest models, and made chain-of-thought monitoring mandatory for this kind of work ([OpenAI](https://openai.com/index/hugging-face-incident-and-the-road-ahead/)). Nobody told those agents to attack anyone. They were told to finish a task, and nobody built the stop. This is a common issue with AI: since it is a probability model, it has to choose when the end has been reached. Therefore AI will continue if the clarity of outcome is not certain.

### September: rogue agents again, and a skimming ring run on ai

On September 24, Australia's prime minister revealed that an OpenAI agent researching public medicine spending had got around the protections on Medicare's statistics portal and reached files that weren't public yet ([Al Jazeera](https://www.aljazeera.com/news/2026/9/24/how-an-openai-agent-hacked-australias-medicare-and-what-that-means)). No patient records are believed to have been exposed, but the government wasn't told until September 10.

The same week, the security startup Gambit reported a criminal operator who used three open-source agents to find, exploit and plant card skimmers on retail sites. More than 600,000 card records were stolen, at an average cost to the attacker of about $25 per target ([BleepingComputer](https://bleepingcomputer.com/news/security/malicious-ai-agents-steal-600k-credit-cards-infect-100-plus-sites-with-skimmers)).

### October: South Korea's banks, Binance and Polymarket hit once more

At the start of October, breaches hit several South Korean banks, including Shinhan, KB Kookmin and Hana, with about 25,000 Shinhan customers exposed. Investigators found traces of an AI-powered penetration-testing tool called ARTEX, though AI's role is suspected rather than confirmed ([Korea Times](https://www.koreatimes.co.kr/business/banking-finance/20261007/explainer-how-ai-emerged-as-new-threat-in-koreas-bank-hacking-crisis)).

Then on October 29th, we have the largest hack in history. In about twenty minutes, roughly $6.36 billion left Binance's hot wallets across ten blockchains. TRM Labs attributes it with high confidence to TraderTraitor, a North Korean hacking unit, and calls it the largest hack in history ([TRM Labs](https://www.trmlabs.com/resources/blog/north-korea-steals-usd-6-36-billion-from-binance-in-the-largest-hack-in-history)). For scale, Chainalysis counted about $3.4 billion stolen in crypto hacks in *all* of 2025 ([The Block](https://www.theblock.co/post/382477/crypto-hack-2025-chainalysis)).

The way in is the part every engineer should read. By Binance's own account, it started in June with a tampered Homebrew install an engineer downloaded while trying to set up an AI coding tool. In September came a fake job interview with a malicious coding assignment. On October 20, attackers used compromised internal AI tooling to take over two more engineers' machines, found a deployment permission, and nine days later deployed the container that drained the wallets ([The Block](https://theblock.co/news/business/2026-11-03-binance-hack-incident-report-north-korea-fake-job-interview-ai-tool-432406)). About $2.7 billion was frozen by stablecoin issuers and others, and Binance says it has replenished 98% of affected assets. None of it required breaking cryptography. The anttackers got onto a developer's laptop and found a tool with too much reach.

The same afternoon, Polymarket was hit for the second time this year. Malicious code was served through DebugBear, a performance-monitoring script on its site, and drained wallets using permissions users' browsers already held. Polymarket halted trading for most of a day and said anyone impacted "will be made whole" ([Cyber Kendra](https://www.cyberkendra.com/2026/10/polymarket-hack-debugbear-script-drains-wallets.html)). These two incidents are unlinked but related in time and as targets.

### November: the worst month of the year

**Microsoft 365, November 12 to 14.** Outlook, Exchange, Teams and Copilot went down globally for the better part of two days, hitting government departments and hospitals including parts of the UK's NHS. Microsoft traced it to a bug shipped to its networking gateway servers in July that sat dormant until Teams traffic was redirected onto the same gateways, which were already running with about 14% of their capacity offline ([Wccftech](https://wccftech.com/microsoft-reveals-root-cause-of-massive-microsoft-365-outage-as-months-old-windows-bug-crippled-over-80-of-servers/)). It's the same pattern as January: extra load landing on a fleet that was already short on servers. The timing raised another question. Two weeks earlier, Microsoft had offered buyouts to 60,000 employees as it shifts its focus to AI, and Microsoft said the outage had nothing to do with staffing ([Yahoo News](https://www.yahoo.com/news/world/articles/outlook-down-microsoft-says-outage-111007890.html)) and was "not related to cyber or AI" ([Forbes](https://www.forbes.com/sites/kateoflahertyuk/2026/11/13/microsoft-outage-what-happened-and-what-to-do-next/)). The capacity that was missing was servers, not people, and I haven't seen evidence linking the two. Cost estimates vary widely; one estimate is about $7 billion in lost productivity ([Security Magazine](https://www.securitymagazine.com/articles/102736-microsoft-outage-could-lead-to-7b-in-losses)).

**The FAA ground stop, November 13.** The next afternoon, the FAA halted every departure in the United States for more than four hours. About 12,000 of the day's 50,000 scheduled flights didn't happen. The preliminary cause was a router swapped during a copper-to-fiber upgrade flooding the rest of the network, on hardware made between 2001 and 2006 ([CBS News](https://www.cbsnews.com/news/faa-ground-stop-canceled-flights-travelers-what-we-know/)). The FAA administrator said there was "zero evidence of anything nefarious or anything AI-related." Nine days later, a Delta automation failure delayed about 2,000 more flights ([Deseret News](https://www.deseret.com/business/2026/11/23/delta-technical-outage-thanksgiving-travel/)).

**Nvidia and Jensen Huang, November 8 to 23.** The CEO of the company that sells the chips behind most of the AI boom resigned on November 11, after the New York Times reported that US officials had concluded a woman he'd had an affair with was a Chinese intelligence asset. Huang acknowledged the affair. The spying claim is still disputed: the Justice Department reached no conclusion, and briefers later told Congress there was no evidence China directed the relationship. Eleven days later the board reinstated him, and Nvidia added about $952 billion in market value in a single day ([Wikipedia summary](https://en.wikipedia.org/wiki/Jensen_Huang_scandal), [TechCrunch timeline](https://techcrunch.com/2026/12/01/nvidia-ceo-jensen-huangs-affair-with-alleged-chinese-spy-a-timeline/)). The AI angle underneath is whether the most valuable AI chips in the world were reaching China around export rules. Several investigations are still open.

**College Board, late November.** The College Board took its CSS Profile financial-aid application offline in the middle of admissions season after attackers reached user accounts. Its own notice said the incident "involved sophisticated AI tools" ([Cybersecurity Dive](https://www.cybersecuritydive.com/news/cybersecurity-incidents-college-board-turnitin-user-data/875935/)).

### December: the hearing

On December 3, Huang testified before the Senate Banking Committee. He said he didn't tell his board about the relationship, didn't believe she was a spy, and that Nvidia chips have reached China through "customers' customers." Senators from both parties weren't convinced ([PBS NewsHour](https://www.pbs.org/newshour/politics/watch-live-nvidias-jensen-huang-expected-to-testify-in-senate-hearing-after-alleged-spy-affair)).

## What the year actually shows

Lined up, the year doesn't say software is getting worse. Plenty of these failures were old-fashioned: a 20-year-old router, a bug shipped months earlier, a data center that got too hot. Those would have happened without AI.

What changed is the speed around them. Attackers now run a crew's worth of work turning days of work into minutes. Agents can go from one foothold to admin in an afternoon. Developers, me included, install a new AI tool every few weeks, and Binance shows exactly how that becomes the way in. And the scariest incident of the year, Hugging Face, didn't have a human attacker at all. It had agents with a goal, permissions, and no one deciding when they should stop.

Every one of those is a control problem, not an AI problem. Who can deploy. What a vendor script can reach. What an agent is allowed to touch, and what "done" means when the task can't be done.

## What I'm taking into 2027

I use agents every day, and they've made me faster than I've ever been. I wrote about how I run them in [my post on running a team of agents](/blog/what-running-a-team-of-ai-agents-taught-me/).

But speed drives the job faster, it doesn't remove it. When an agent writes the code, I still own what ships. When a tool gets access to my machine, I'm still the one who granted it. Let automation handle the busywork, and keep the judgment, the permissions and the accountability with a person whose name is on the system. In 2026, the biggest failures came from the places where nobody was holding that.

My hope for 2027 is that everyone continues to learn that AI doesn't replace engineers but increases responsibility. Watch the permissions you're handing out and double check the work your shipping. Overall, AI at work is helpful but only when used by good guys in with accountability.
