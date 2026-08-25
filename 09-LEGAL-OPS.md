# Legal and Operations Guardrails

Everything below is from verified 2026 research. None of it is optional; most of it is cheap.

## Advertising Claims (FTC)

- The FTC requires a documented "reasonable basis" BEFORE making objective durability claims. "Lasts 5,000 years" is an objective claim.
- Our substantiation file (assemble before the first ad runs): vitrification/absorption test data for our exact clay body, fired-ceramic longevity literature, the porcelain-memorial industry's lifetime-warranty precedent, and ideally a materials-lab letter.
- Safe claim architecture: "the same medium as tablets that have survived 5,000 years" (historically true), "survives a typical house fire" (not "fireproof"), "will not fade" (fired pigment, defensible). Never "indestructible": clay shatters when dropped, and every marketer's overclaim becomes a viral counterexample.

## Returns and Chargebacks

- Personalized goods are lawfully non-returnable, BUT California Civil Code 1723 requires the no-refund policy to be conspicuously displayed at point of sale, or CA customers get 30-day return rights. Policy goes on the product page, checkout, and policy page. Launch-blocking checklist item.
- The proof-approval step (customer approves the rendered inscription before firing) is simultaneously our rework prevention and our strongest chargeback defense. Never fire without recorded approval.

## Terms of Service Model

- Copy the StoryWorth structure: customer RETAINS ownership of their story; grants us a worldwide, perpetual, sublicensable license to use it to provide the service (inscribe, reproduce for replacements, archive); marketing use requires separate consent. Our templates and designs remain ours.

## Insurance and Entity

- Craft product liability insurance: $24-34/month (ACT Insurance, Insurance Canopy, Thimble).
- Separate LLC for this venture, distinct from the safety companies.
- If we sell the burial registry or archive custody as a standing promise, plan a structure that outlives the LLC (independent foundation or endowed trust, the Permanent.org / Arctic World Archive model). "Forever" from a dissolvable LLC is the objection every forever-business faces; the ones that survive it moved custody to a foundation.

## Shipping SOP (the margin protector)

1. ISTA 3A-tested double-box design, 2-3 inches cushioning on all six sides, inner box floating.
2. Photo-document every pack-out (box, cushioning, seams) before sealing.
3. Third-party parcel insurance (~$2-3 per $100 declared), never rely on carrier claims (USPS excludes ceramic breakage outright; carriers deny 30-50% of damage claims).
4. No-questions free replacement policy, advertised proudly.
5. Test the smallest defensible box: dim weight (L x W x H / 139) is the dominant freight cost driver.

## Artisan Contracts

- White-label agreement, fixed wholesale price exhibit (keystone: maker ~50% of retail), product-category exclusivity, confidentiality, quality spec tied to the approved proof, and agreed lead times with a holiday calendar.
- 2-3 contracted makers minimum before any serious marketing spend.

## Website Stack (v1, verified pricing; superseded in part by the live Cloudflare build)

- The live build: Cloudflare Pages + D1 waitlist + Email Routing (zero monthly cost). Shopify becomes relevant at commerce launch.
- Dictation pipeline: Twilio call recording ($0.0025/min) + Whisper/AssemblyAI transcription ($0.0025-0.006/min). A 10-hour life story costs under $5 to capture. Give capture away free; it is the funnel.
- Claude API for the distillation experience (the "forge your story" interview).
