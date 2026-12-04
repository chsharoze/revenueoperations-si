---
title: "What agent-ready inbound means for a HubSpot portal"
description: "The five Agent-Ready Inbound levels, and where a HubSpot portal fits: agent leads marked in the CRM, and a person confirming anything that commits you."
answer: "Agent-Ready Inbound is five levels: Findable, Answerable, Bookable, Attributable and Accountable. For a CRM such as HubSpot, the key tests are whether an agent-sourced lead is marked in a property you can report on, and whether a person confirms anything that commits you."
area: CRM
published: 2026-12-05
lastVerified: 2026-12-05
sources:
  - title: "Agent-Ready Inbound: five levels for inbound that works with AI assistants"
    url: https://agentreadyinbound.com/
  - title: "The Agent-Ready Inbound framework: five levels in depth"
    url: https://agentreadyinbound.com/framework/
  - title: "Worked example: RevOps Field Notes against Agent-Ready Inbound"
    url: https://agentreadyinbound.com/example/
draft: true
---

Agent-Ready Inbound is a checklist of five levels a business can test itself against, to see whether a buyer's AI assistant can find it, get straight answers, ask for a call, and leave a lead that a person still confirms. The levels build on each other, so work through them in order and stop at the first one you fail.

The framework is written for any CRM. HubSpot appears in its worked example, where meeting request details go to RevOpsDev's HubSpot CRM as a form submission.

## The five levels

1. Findable: can an assistant find you and see what you offer?
2. Answerable: can it get straight answers from you, not scraped pages?
3. Bookable: can it check availability and request a call?
4. Attributable: does the lead land in your CRM marked as coming from an agent?
5. Accountable: does a person confirm anything that commits you?

Findable and Answerable mostly happen on your website, which any assistant with web access can read. Bookable and Attributable mostly happen on a server that only some buyers will connect. As of December 2026, assistants do not connect to a vendor's MCP server on their own: the buyer has to add the server's URL themselves.

## Where the CRM comes in

The Attributable level is a CRM test. Send yourself a test request through the agent path, find the contact in your CRM, and look at the source fields and the form submission. Then ask whether someone who did not send it could tell the lead came from an assistant, and whether you could build a report of all such leads.

What to build is a field on the request that names the assistant or client that sent it, carried into a contact property you can report on. A separate form or source value for agent requests keeps them apart from ordinary form fills.

It usually fails in one of three ways. Agent leads arrive with the same source as every other form fill, or with an unknown source. The assistant name is captured but never mapped to a property, so nobody can report on it. Or the server logs full arguments, which turns a usage log into a store of personal data.

## Accountable

Anything that commits your business (a meeting, a price, a discount, a promise of delivery) is confirmed by a person before it counts. Make every committing action a request that a person approves, keep the confirmation step on your side rather than in the assistant's prompt, and keep a log of what was requested and when.

## In the worked example

In the worked example, RevOps Field Notes, a meeting request can carry the name of the assistant that made it, and request details go to RevOpsDev's HubSpot CRM as a form submission. Marking the contact in the CRM as coming from an agent, in a property that can be reported on, is not documented there, so the example counts it as not built.
