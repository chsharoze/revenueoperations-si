---
title: "How to check your HubSpot calculated property limit"
description: "Read your portal's calculated property limit and usage through the CRM limits API, and distinguish stable calculation creation from beta rollups."
answer: "Each HubSpot portal has one overall calculated-property limit, and the CRM limits API returns it with your current usage. HubSpot documents this tracking for Professional and Enterprise only."
area: Properties
published: 2026-11-27
lastVerified: 2026-11-27
sources:
  - title: "Calculated property limits endpoint"
    url: https://developers.hubspot.com/docs/api-reference/latest/crm/limits-tracking/get-calculated-properties
  - title: "CRM limits tracking guide"
    url: https://developers.hubspot.com/docs/api-reference/legacy/crm/limits-tracking/guide
  - title: "Stable properties API guide"
    url: https://developers.hubspot.com/docs/api-reference/legacy/crm/properties/guide
  - title: "Beta properties schemas API guide"
    url: https://developers.hubspot.com/docs/api-reference/2027-03-beta/crm/schemas/properties/guide
draft: false
---

Check the reported limit before you plan more properties. The API returns one overall limit and a usage figure per object, with no separate limit for each object.

Your subscription determines the count, and the guide points you to the product catalog rather than giving tier counts. Use your portal's response when checking capacity.

## What to check

1. Call `GET /crm/limits/2026-09/calculated-properties`. The legacy endpoint is `GET /crm/v3/limits/calculated-properties`. Authorize the request with an accepted CRM scope, such as `crm.objects.contacts.read`.
2. Read `overallLimit` for the maximum calculated-property count and `overallUsage` for the current total. The response also includes `overallPercentage`.
3. Inspect `byObjectType` to locate usage by object. Each entry contains `objectTypeId`, `pluralLabel`, `singularLabel` and `usage`; it has no `limit` field. Compare total usage with the overall limit when checking capacity.
4. For calculation properties created through the stable properties API, set `fieldType` to `calculation_equation` and supply your formula in `calculationFormula`. Supported `type` values are `number`, `bool`, `string` and `enumeration`. Plan maintenance before creation: API-created calculation properties cannot be edited in the HubSpot UI.
5. For rollup creation, use the documented **beta** schemas API: `POST /crm/schemas/2027-03-beta/objects/{objectTypeId}/properties`. Set `fieldType` to `CALCULATION_ROLLUP`, `type` to `NUMBER`, and include `rollupConfig`. Its required fields are `associatedRecordType`, `associatedRecordProperty`, `associationSpec` and `rollupType`.

## Common mistakes

Do not interpret an object's `usage` as its own allowance: the response provides one overall limit. Keep the overall count and object breakdown separate in your review.

Do not copy formula syntax between the stable properties API and the beta schemas API without checking it. Their formula syntaxes differ. Keep the beta label visible when documenting rollup creation for your team.
