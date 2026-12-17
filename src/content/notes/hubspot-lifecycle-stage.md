---
title: "HubSpot lifecycle stage: stages, rules and sync"
description: "Check the default HubSpot lifecycle stages, what sets them, the forward-only rule, company-to-contact sync and the stage date properties."
answer: "Lifecycle stage is the contact and company property that shows where a record is in your marketing and sales process. HubSpot tools such as imports, forms, the API and workflows only move it forward; to set an earlier stage with them, clear the value first."
area: CRM
published: 2026-12-18
lastVerified: 2026-12-18
sources:
  - title: "Use lifecycle stages"
    url: https://knowledge.hubspot.com/records/use-lifecycle-stages
  - title: "Manage how lifecycle stages sync between objects"
    url: https://knowledge.hubspot.com/object-settings/manage-how-lifecycle-stages-sync-between-objects
  - title: "Create and customize lifecycle stages"
    url: https://knowledge.hubspot.com/object-settings/create-and-customize-lifecycle-stages
  - title: "Change record lifecycle stages in bulk"
    url: https://knowledge.hubspot.com/records/change-record-lifecycle-stages-in-bulk
  - title: "Contacts API"
    url: https://developers.hubspot.com/docs/api-reference/2026-03/crm/objects/contacts/guide
  - title: "Companies API"
    url: https://developers.hubspot.com/docs/api-reference/latest/crm/objects/companies/guide
draft: false
---

The _Lifecycle stage_ property exists on contacts and companies. Its internal name is `lifecyclestage`, which is the name you use in API requests. Each update's source shows in the property history, so start there when a stage looks wrong.

## The default stages, in order

1. **Subscriber:** opted in to hear more, for example through a blog or newsletter sign-up.
2. **Lead:** converted on your website or through another interaction beyond a subscription.
3. **Marketing Qualified Lead:** qualified by marketing as ready for sales.
4. **Sales Qualified Lead:** qualified by sales as a potential customer. Its sub-stages are stored in the _Lead Status_ property.
5. **Opportunity:** associated with a deal.
6. **Customer:** has at least one closed deal.
7. **Evangelist:** a customer that has advocated for you.

**Other** is for records that fit none of these stages.

## How the stage gets set

1. **Record creation.** A pipeline rule can set a default stage for new contacts and companies. A form's own default stage setting, or a stage you set while creating the record by hand, takes priority. With the rule off, the stage stays blank, except for records created from the contacts or companies home page, on an associated record or through a form without its own default: those get the first stage in display order.
2. **Deals and leads.** Automation settings can set a stage on associated contacts and companies when their first deal is created, when an associated deal is won, or when a lead is associated. A lead created by an automation such as _Create a lead_ does not update the stage.
3. **Imports.** Import a _Lifecycle stage_ column. Values must match the stage's internal value or its English label.
4. **Workflows.** Use the _Edit record_ action. Workflows need a Professional or Enterprise subscription.
5. **Manual edits.** Edit one record, or bulk edit from the contacts or companies index page.
6. **Other tools.** Chatflows, the API and integrations that sync the property, such as Salesforce, can also set it.

## The forward-only rule

Default automatic updates, and updates from imports, forms, the API, the Salesforce integration and workflows, only move the stage forward. To set an earlier stage with those tools, clear the value first, manually or with a workflow. In a workflow, add one _Edit record_ action with _Clear existing property value_ selected, then a second _Edit record_ action that sets the earlier stage. A manual edit can set an earlier stage directly. The details are in [why a lifecycle stage won't move backwards](/notes/lifecycle-stage-moving-backwards/).

The deal, lead and company sync settings never set a stage backwards. A Customer contact keeps that stage when a new deal is created; a Lead contact moves to Opportunity.

## Company to contact sync

The _Sync lifecycle stages_ setting copies a primary company's stage to its associated contacts. It applies when a company is first associated as primary and whenever that company's stage changes. Sync runs one way: a contact's stage change does not update its company. Because sync only moves forward, a company set to Lead updates a Subscriber contact but leaves an Opportunity contact alone.

Contacts created by conversational enrichment do not take the company's stage until the company's stage changes after the contact is created. With the Salesforce integration's _Lifecycle stage sync_ on, changes from _Automatic lifecycle stage transitions_ apply to every contact associated with the same company.

## Custom stages

You can add, rename, reorder and delete stages under Settings > Objects > Contacts > Lifecycle Stage. You need Super Admin permissions. Each new stage gets its own calculated properties. A stage that holds records or is used in other tools must be cleared of both before you delete it, and a stage set as a connected app's default cannot be deleted. If you tracked stages in a custom property, HubSpot recommends moving back to the default _Lifecycle stage_ property.

## Reporting on stages

Every default and custom stage has four calculated properties: _Date entered [stage]_, _Date exited [stage]_, _Latest time in [stage]_ and _Cumulative time in [stage]_. The two time properties are in seconds and need a Professional or Enterprise subscription. They stay empty for a record's current stage until it leaves, unless it was in that stage before.

The legacy _Became a [stage] date_ properties behave differently. A manual move to an earlier stage clears the later stage's legacy date and fills the earlier one. Clearing the stage keeps the most recent legacy date. The calculated properties are not cleared by a backward move.

## Common mistakes

Do not expect a deal to return a Customer to Opportunity. Deal settings do not move stages backwards.

Do not trigger a workflow on _Latest time in [stage]_ or _Cumulative time in [stage]_ for records still in that stage: they will not enroll. Use _Lifecycle stage is any of [stage]_ with _Lifecycle stage not updated in last [x] days_.

Do not import an earlier stage without clearing the current value first. An import only moves the stage forward.

To query these notes from an AI assistant, add [RevOps Field Notes from the Claude directory](https://claude.ai/directory/revops).
