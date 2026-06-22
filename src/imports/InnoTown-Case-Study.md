# InnoTown
### An Immersive Mixed Reality Experience for Deloitte | Apple Vision Pro

**Role:** Sole UI/UX Designer
**Client:** Deloitte (Internal Innovation Project)
**Platform:** Apple Vision Pro · Mixed Reality
**Industry Focus (POC):** Grocery & Retail

---

## Overview

InnoTown is a mixed reality experience designed and built internally for Deloitte to solve a recurring challenge: client-facing teams across different industry offerings each had their own point of view, research, and innovation assets — but no unified way to bring them together for client visits. Solutions were scattered across teams, formats, and decks.

InnoTown reimagines this as a single, immersive destination. Built for Apple Vision Pro, it transforms a leadership-authored point-of-view white paper into a fully spatial, AI-driven storytelling experience — one that adapts in real time to who is in the room.

For the proof of concept, the grocery and retail industry was chosen as the lens, with the experience built around an internal Deloitte point-of-view paper on the future of stores.

---

## The Challenge

Deloitte's industry expertise was deep but fragmented — distributed across offerings, teams, and static documents. There was no consistent, memorable way to bring a client into that thinking during an in-person visit. The goal was to design something that could:

- Consolidate Deloitte's industry solutions into one cohesive experience
- Adapt dynamically to different client personas (business, product, technical)
- Feel less like a presentation and more like stepping inside the future itself
- Use AI meaningfully — not as a gimmick, but as a guide and a personalization engine

---

## Designing the Experience

### Acute — The AI Guide

The experience opens with **Acute**, a robot companion who acts as host and guide throughout the journey. Acute asks for the visitor's name and guest ID — lightweight onboarding that allows the system to tailor everything that follows to the visitor's industry and role.

A key design decision was **persona-based response logic**: depending on whether a visitor identified as product, business, or technical, Acute's tone and depth of answers shifted accordingly — product insights for product people, financial framing for business stakeholders, and technical detail for technical visitors. The same question, asked by two different visitors, could surface two very different answers.

**Interaction design:** visitors physically *wave* to summon Acute, mirroring how you'd greet a person — a small gesture designed to make the AI feel approachable rather than transactional. Once summoned, visitors could simply speak their question aloud.

**Subtle state feedback:** Acute's color shifted to communicate system state without any UI overlay —
- **White** — neutral, idle
- **Yellow** — listening
- **Green** — responding

This ambient color language let visitors always know where they stood in the conversation, without breaking immersion with text or icons.

To keep the POC tightly scoped and reliable, Acute's knowledge was grounded entirely in a **RAG (Retrieval-Augmented Generation) system** built from the grocery industry white paper and related research — giving it deep, accurate command of the subject matter while keeping responses bounded to the intended use case.

---

### The Journey: Four Scenes, One Story

After onboarding, visitors are introduced to a miniature model of a future store and a timeline of **four scenes** representing different facets of Deloitte's vision for the industry. Visitors could follow the story linearly or jump directly to any scene.

**Scene 1 — The Future Storefront**
A miniature model exploring how store floors and layouts could evolve, introducing Deloitte's indoor navigation solution ("Unlimited Reality") and smart replenishment for perishable goods. Where relevant, short videos expanded on these solutions — triggered intentionally by a **thumbs-up gesture**, so visitors stayed in control of pacing rather than having content auto-play over them.

**Scene 2 — Inside the Store: The Smart Cart**
A miniature walkthrough followed a guest through the store, surfacing a representative cart screen overlay. This simulated logging in via phone, pulling up personal preferences and shopping habits, and placing an order with light edits and recommendations — with fresh produce remaining the only items selected in person, everything else fulfilled and packed in the background by the time the guest checked out.

**Scene 3 — Life-Size Grocery Store**
The experience shifts scale entirely: visitors step into a **life-size, full mixed reality grocery store**, surrounded by produce. Here, they could physically pick up vegetables and place them in a cart — with the cart visually recognizing each item added in real time. Checkout was simulated through a phone object that visitors dragged toward the cart, completing with clear visual payment feedback. This brought Deloitte's smart cart concept to life as something tangible rather than theoretical.

A large in-scene banner — representing the white paper's point on cross-selling — let visitors transition directly from the grocery floor into a connected restaurant space, with a deliberately smooth spatial transition between the two.

**Scene 4 — The Restaurant**
A life-size dining setting: a four-person table with three dishes, a restaurant kiosk menu nearby. Each dish on the table displayed live nutritional detail — calories, macro and micronutrients — directly above it. Visitors could subscribe to a meal type they liked, simulating Deloitte's vision for ingredient or meal subscription delivery tied to dietary preference.

---

### The Close

The experience ends with Acute returning to deliver a **personalized summary** — what the visitor explored, what they engaged with, and the questions they asked throughout the journey. Visitors could rate their experience via emoji reactions. (A "print summary" feature was scoped but not implemented in this POC.)

---

## Design Principles Applied

- **Ambient feedback over explicit UI** — color states, gestures, and physical interactions replaced traditional screens and buttons wherever possible
- **Adaptive storytelling** — the same narrative flexed in tone and depth based on who was experiencing it
- **Scale as a storytelling device** — moving from miniature model to life-size MR reinforced the feeling of stepping into the future, rather than viewing it
- **Visitor-controlled pacing** — gesture-gated video playback (thumbs up) kept the experience from feeling automated or passive
- **Grounded AI** — RAG-based responses kept Acute's intelligence accurate and on-topic rather than open-ended

---

## My Role

As the sole UI/UX designer on InnoTown, I owned the experience end-to-end — from onboarding and persona logic, to spatial scene design across miniature and life-size scale, to the interaction and gesture language for the AI guide, smart cart, and checkout flows. Every micro-detail, from Acute's color states to the wave-to-summon gesture, was designed to make an AI-driven, multimodal experience feel intuitive and human rather than technical.

---

## Outcome

InnoTown demonstrated how Deloitte's fragmented industry research and offerings could be unified into a single, adaptive, spatial experience — giving client-facing teams a powerful new way to bring leadership thinking to life during client visits, grounded in a real industry point of view and built for the next generation of spatial computing.
