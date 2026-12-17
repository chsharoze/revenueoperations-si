---
title: "HubSpot lifecycle stage: why it won't move backwards"
description: "Check when you must clear a lifecycle stage before moving it backwards, how to build the workflow and which stage dates change."
answer: "HubSpot's default automatic lifecycle updates and updates through imports, forms, API, Salesforce and workflows only move stages forward. To set an earlier stage with those tools, you must clear the existing value first."
area: CRM
published: 2026-11-28
lastVerified: 2026-11-28
sources:
  - title: "Use lifecycle stages"
    url: https://knowledge.hubspot.com/records/use-lifecycle-stages
  - title: "Change record lifecycle stages in bulk"
    url: https://knowledge.hubspot.com/records/change-record-lifecycle-stages-in-bulk
  - title: "Manage how lifecycle stages sync between objects"
    url: https://knowledge.hubspot.com/object-settings/manage-how-lifecycle-stages-sync-between-objects
draft: false
---

You can manually set a lifecycle stage to an earlier value. Treat that as a separate case when you investigate a record that will not move backwards through an import or workflow.

You also need to distinguish the legacy "Became a [stage] date" properties from the newer calculated properties. On a manual move to an earlier stage, the legacy date for the greater stage clears and the date for the new lesser stage is populated. The newer calculated properties are not cleared by a backward move.

## What to check

1. Identify what is setting the stage. Deal-created and deal-won settings can update associated contacts and companies, but those settings do not move lifecycle stages backwards.
2. If you are importing an earlier stage, clear the records' lifecycle stage values before you import. Clearing can be done manually or through a workflow.
3. If you use a workflow, add two Edit record actions: first clear the lifecycle stage using the Clear existing property value checkbox, then set the earlier stage. You need a Professional or Enterprise subscription to use workflows.
4. Check the date properties separately. Clearing lifecycle stage leaves the legacy date for the most recent stage in place. Each default or custom stage also has calculated Date entered, Date exited, Latest time in and Cumulative time in properties.

## Common mistakes

Do not assume that creating a new deal will return a Customer contact to Opportunity. The deal settings do not make that backward change.

Do not expect the calculated stage properties to reset when you move backwards. Keep the legacy date behaviour separate when you review the record's stage history.

For the default stages, how each tool sets them and the stage date properties, see the [HubSpot lifecycle stage guide](/notes/hubspot-lifecycle-stage/).
