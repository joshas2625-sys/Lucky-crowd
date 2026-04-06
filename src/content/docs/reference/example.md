---
title: API Reference
description: Lucky Crowd REST API reference.
---

The Lucky Crowd API lets you create and manage draws programmatically.

## Base URL

```
https://api.luckycrowd.app/v1
```

All requests require an `Authorization: Bearer <token>` header. Obtain a token from your account settings.

---

## Draws

### `POST /draws`

Create a new draw.

**Request body**

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | Display name of the draw |
| `description` | string | no | Public description |
| `draw_at` | ISO 8601 datetime | yes | Scheduled draw time |
| `max_entries` | integer | no | Maximum number of entries (unlimited if omitted) |

**Response** — `201 Created`

```json
{
  "id": "draw_abc123",
  "name": "Holiday Raffle 2026",
  "entry_url": "https://luckycrowd.app/enter/draw_abc123",
  "draw_at": "2026-12-24T18:00:00Z",
  "status": "open"
}
```

---

### `GET /draws/{id}`

Retrieve a draw by ID.

**Response** — `200 OK`

```json
{
  "id": "draw_abc123",
  "name": "Holiday Raffle 2026",
  "entry_count": 142,
  "draw_at": "2026-12-24T18:00:00Z",
  "status": "open"
}
```

---

### `POST /draws/{id}/run`

Trigger the draw and select winner(s). Only works when `status` is `"open"` and the current time is on or after `draw_at`.

**Response** — `200 OK`

```json
{
  "draw_id": "draw_abc123",
  "winners": [
    { "entry_id": "entry_xyz789", "prize": "Grand Prize" }
  ],
  "audit_url": "https://luckycrowd.app/audit/draw_abc123"
}
```

---

## Entries

### `POST /draws/{id}/entries`

Submit an entry for a draw.

**Request body**

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | Participant's display name |
| `email` | string | yes | Used to notify if they win |

**Response** — `201 Created`

```json
{
  "entry_id": "entry_xyz789",
  "draw_id": "draw_abc123"
}
```

---

## Error codes

| Code | Meaning |
|---|---|
| `400` | Bad request — check required fields |
| `401` | Missing or invalid API token |
| `404` | Draw not found |
| `409` | Entry already exists for this email |
| `422` | Draw is not open (already run or cancelled) |
