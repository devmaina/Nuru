# Security Specification & Payload-First Audit — Nuru School Solutions

## 1. Data Invariants
- **Default-Deny Catch-All**: Any path outside `inquiries/{inquiryId}` and `orders/{orderId}` is strictly denied (`allow read, write: if false;`).
- **Admin-Only Read/Delete**: Only the verified administrator (`request.auth.token.email == 'ibgroup.live@gmail.com' && request.auth.token.email_verified == true`) can list, read, or delete `inquiries` and `orders`. Unverified or non-admin users cannot scrape PII (`email`, `whatsapp`, `contact`).
- **Strict Create Schemas**: Public visitors may create `inquiries` and `orders` only when all required fields are present, no shadow/extra keys are injected (`hasOnly`), string lengths are bounded, email/phone patterns match, `items` list is bounded and type-checked, `total` is a non-negative bounded number, and `createdAt == request.time`.
- **Immutability**: Client updates on `inquiries` and `orders` are disabled (`allow update: if false;`).

## 2. Adversarial Payloads Blocked
1. Shadow key injection (`{ ..., isAdmin: true }`) -> Blocked by `hasOnly(...)`.
2. Unverified admin email spoof (`email_verified: false`) -> Blocked by `isAdmin()`.
3. Non-admin `list` scraping on `inquiries` or `orders` -> Blocked by `allow list: if isAdmin()`.
4. Oversized document ID injection (`> 128` chars or invalid chars) -> Blocked by `isValidId()`.
5. Client-forged timestamp (`createdAt != request.time`) -> Blocked by `data.createdAt == request.time`.
6. Empty/oversized message (`> 2000` chars) -> Blocked by `.size()` bounds.
7. Invalid email format -> Blocked by `.matches(...)`.
8. Invalid phone format -> Blocked by `.matches(...)`.
9. Negative or string `total` on `orders` -> Blocked by `data.total is number && data.total >= 0`.
10. Empty `items` array or non-string first item -> Blocked by `data.items.size() > 0 && data.items[0] is string`.
11. Unbounded `items` array (`> 50`) -> Blocked by `data.items.size() <= 50`.
12. Client `update` tampering -> Blocked by `allow update: if false;`.
