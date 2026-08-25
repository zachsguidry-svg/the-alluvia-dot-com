# Roadmap and Open Questions

## Phase 0: Decide (COMPLETE)
- [x] Pick the name: **ALLUVIA** (locked Aug 2, 2026; "the land of what remains," ties to Louisiana's alluvial ground)
- [x] Domain purchased: **thealluvia.com** via Cloudflare Registrar, Aug 5, 2026 ($10.46/yr); thealluvia.ai purchase initiated
- [x] Site DEPLOYED: Cloudflare Pages project "alluvia" live at alluvia.pages.dev, custom domain thealluvia.com attached and serving
- [x] Email routing configured AND verified: zach@thealluvia.com forwards to Zach's Gmail (tested from iCloud Aug 6)
- [x] Gmail "Send mail as" COMPLETE (Aug 6): Zach sends AND receives as zach@thealluvia.com
- [x] Wrangler CLI authenticated on Zach's Mac (Node via nvm) for deploys
- [x] Waitlist backend LIVE: Cloudflare D1 "alluvia-waitlist" + /api/waitlist Pages Function, verified end to end
- [x] Masterworks tier designed, imaged, and LIVE on the site (see 12-MASTERWORKS.md)
- [x] GitHub repo created: github.com/zachsguidry-svg/the-alluvia-dot-com
- [ ] thealluvia.ai: attach to Pages project when nameservers go active
- [ ] Register social handles: instagram.com/thealluvia, tiktok.com/@thealluvia, x.com/thealluvia, youtube.com/@thealluvia, facebook.com/thealluvia, pinterest.com/thealluvia (Pinterest matters: gift-buyer heavy)
- [ ] Decide: family-land burial only, or company burial ground ambition later

## Phase 1: Validate (in progress)
- [x] Zach contacted Jeremiah Peterson with the proposition letter (SENT Aug 6 via Etsy; see 06-EXPERTS.md outreach log)
- [ ] Backup outreach: Hicks, Meszaros
- [ ] Order 3-5 prototype tablets (one per tier: hand-inscribed, inglaze decal, laser microtext)
- [ ] Fire and torture-test a prototype (water bath, freezer cycles, oven; document for the FTC substantiation file AND the marketing footage: burning the tablet on camera and reading it after is the whole ad)
- [ ] Form the LLC, get craft liability insurance

## Phase 2: Pilot (months 2-3)
- [ ] Commerce storefront + proof-approval flow
- [x] STORY-FORGING EXPERIENCE LIVE (Aug 25): thealluvia.com/forge, the Scribe distills a telling into The Line / The Inscription / The Chapter with a reforge loop; runs on Workers AI (llama-3.3-70b) via the AI binding, zero external keys; every forging saved to D1 table forge_stories; verified end to end (story #1: Ruth Guidry, "Ruth stood between taking and giving waters"). Upgrade path: swap MODEL/run() in site/functions/api/forge.js to the Claude API when an Anthropic key is added as a Pages secret.
- [ ] Phone dictation line (Twilio + transcription)
- [ ] 50-100 tablet pilot run, outsourced firing, no kiln purchase yet
- [ ] Package design + ISTA-grade double-box, tested by actually shipping tablets around the country
- [ ] Burial Kit v1 (08-BURIAL-GUIDE.md)
- [ ] Seed customers: friends, family, Zach's network, and the Ea-nasir novelty SKU for viral/press reach
- [ ] Automated waitlist confirmation emails from hello@thealluvia.com (Cloudflare Email Sending)

## Phase 3: Launch (months 4-6)
- [ ] Press push (the Dumb Cuneiform playbook proved NYT-level interest exists for far less)
- [ ] SEO pages: "9th anniversary pottery gift," "StoryWorth alternative that lasts forever"
- [ ] Podcast ad test (the channel that built StoryWorth)
- [ ] Funeral home / monument dealer wholesale conversations
- [ ] Masterworks: fabrication feasibility calls (Boston Valley Terra Cotta, Gladding McBean), case quote (Goppion class)
- [ ] Christmas strategy: Story Kit gift box (certificate + mini tablet + magnifier), order cutoffs announced early

## Phase 4: Scale (month 6+)
- [ ] In-house kiln + CO2 laser (~$6K capex) when volume justifies
- [ ] 2-3 contracted artisans on identical white-label terms
- [ ] Archive partnerships (Memory of Mankind deposit, Arctic World Archive) as premium add-ons
- [ ] Registry custody structure (foundation/trust) if the burial registry sells
- [ ] First Masterworks commission

## Open Questions (Zach to decide)

1. **Burial ground ambition:** family land only, or eventually our own dedicated ground, a modern Eridu where stories rest together?
2. **Cuneiform positioning:** English-first with cuneiform seals (honest, recommended), or lean harder into full cuneiform mystique?
3. **B2B second act:** founder-story and first-invoice tablets for businesses (the Kushim hook). Now or later?
4. **The distillation voice:** how sacred vs. how folksy should the AI story-forging experience feel? This IS the product's soul.
5. **Remaining research hole:** exact keyword search volumes need Google Keyword Planner / Ahrefs before committing SEO budget.

## What Makes This Defensible (worth remembering when copycats come)

Any potter can fire a tablet. The moat is the stack: the story-capture and AI distillation experience + contracted scholar-artisans + the brand lore done accurately + the burial ritual + the archive/registry custody. Etsy sellers sell objects. We sell eternity with a workflow.
