---
title: "HubSpot permission sets: tier, assignment and copying"
description: "Check Enterprise access, admin permissions, user assignment and seat requirements before creating or copying HubSpot permissions."
answer: "You need Enterprise and Super Admin permissions to create or edit permission sets, and assigning a set overrides the user's individual permissions. Copying permissions to new users does not assign paid seats."
area: Permissions
published: 2026-11-28
lastVerified: 2026-11-28
sources:
  - title: "Create permission sets"
    url: https://knowledge.hubspot.com/user-management/create-permission-sets
  - title: "Manage user permissions"
    url: https://knowledge.hubspot.com/user-management/manage-user-permissions
draft: false
---

You apply a permission set to users: the creation flow lets you select existing users, and the assignment flow starts with checked users in the user table. Use those user selections when you plan who should receive the set.

A set can be assigned without a seat, but access is the overlap of the set and the user's seat. Check both before you use another user's permissions as a starting point.

## What to check

1. Confirm your subscription and admin access. Creating and editing sets requires Enterprise and Super Admin permissions; assigning them requires Add and edit users permissions. You can only assign sets containing permissions you hold yourself.
2. Select the users in the user table, then choose More and Assign Permission Set. Review their existing permissions first because the assigned set overrides individual permissions.
3. Review everyone currently assigned before editing a shared set. Changes apply to all assigned users. You can create up to 100 permission sets.
4. For a new user, use Copy permissions to new users from the source user's Actions menu. Assign any required paid seat first because copying permissions does not assign paid seats.
5. Allow up to five minutes for permission updates to take effect, and have the user log out and back in. Check the seat and permission set together when reviewing access.

## Common mistakes

Do not treat copying to an existing user as the same option as copying to new users. Copy permissions to another user is a separate beta that Super Admins can opt into.

Do not assume an existing set stays unchanged as HubSpot adds permissions. New permissions added to the set are turned on by default for existing users.
