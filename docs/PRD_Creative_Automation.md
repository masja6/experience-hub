# Product Requirements Document (PRD): Experience Hub – Creative Automation & DAM
**Author:** Abhishek Seth
**Date:** April 2026  
**Status:** Under Review (Engineering, Design, Creative Ops, Legal, Lifecycle Marketing)  
**Objective:** Evolve the Experience Hub into a PSD-first, AI-assisted Creative Orchestration Engine.

---

## 1. Executive Summary & Purpose
This document establishes the system requirements and end-to-end user flows for the **Creative Automation & Personalization** module within the existing Experience Hub. 

Our core philosophy represents a paradigm shift: **The PSD is the incontrovertible source of truth.** Flat assets (JPEGs, PNGs) are merely outputs. The platform must treat layered files, creative inheritance, and brand guardrails as first-class citizens. By integrating an intelligent DAM, a Template Intake Dashboard, and an AI-driven Variant Engine, our platform will allow creators to search, reuse, generate, and auto-refresh creative assets at unprecedented scale—without sacrificing visual fidelity or legal compliance.

---

## 2. Core Persona in Scope
**Primary Persona:** Creative Creator (Visual/Motion Designers, Creative Ops, Lifecycle & Sale Specialists).
These users live in Photoshop. Their goals are to:
1. Ship high-quality creatives rapidly without manual resizing fatigue.
2. Avoid brand, partner, and legal compliance errors.
3. Radically favor **reuse** over net-new creation.

**Mental Model:** *"Can I reuse something safely? If not, what’s the fastest correct way to create this?"*

---

## 3. The Canonical Creative Hierarchy
Creatives on this platform are hierarchical. Changes flow downward; local overrides are preserved.
1. **Master PSD (Core Look):** Dictates layout, composition, typography, and visual grammar.
2. **Regional PSD:** Inherits the Master. Applies localized language, currency formatting, and cultural imagery.
3. **Partner / Bank PSD:** Inherits Regional. Dictates stringent logo safe-zones and legal disclaimers.
4. **Variant Outputs:** The final node. The extracted sizes, channel formats (1:1, 9:16), and placements.

*System Requirement:* The DAM must map these relational dependencies. Updating a Master PSD should trigger optional cascading updates to all child nodes.

---

## 4. End-to-End System Components
To facilitate the circular loop of creative production (Intake → Discovery → Generation → Assembly → QA → Publish → Learn), the system integrates the following 9 engines into the Experience Hub:

### 4.1. Intake & Routing Engine
- **Flow:** Creator receives a request triggered by the Lifecycle/Sale workflow.
- **Requirement:** Forms must auto-fill metadata from Jira or Campaign Briefs. It must capture Objective, Channels, SLAs, and Partner constraints before routing the creator to the workspace.

### 4.2. Creative Memory & PSD-First DAM
Every workflow begins with an aggressive push toward **Discovery & Reuse**.
- **Flow:** Creators search for existing PSDs using intent (e.g., "Winter Getaway, Honeymoon"). 
- **Requirement:** The DAM indexes PSDs natively, surfacing past performance metrics alongside visual search. Flat image exports are hidden behind parent PSD structures to reduce clutter.

### 4.3. Background Image & AI Sourcing Agent
Creators source backgrounds in a strict hierarchy: **DAM → Stock Library → Gen AI**.
- **DAM & Stock Logic:** Requires non-bypassable license gating. Expiration dates must be hard-coded into the asset DB to trigger auto-sunsetting.
- **Gen AI Logic:** Prompt execution must be strictly guided by persona/destination templates. Outputs are immediately subjected to automated brand safety and landmark factuality checks.

### 4.4. PSD Template & Intent-Zone Engine
- **Flow:** Creators upload an approved Master PSD via the Creator Dashboard. Layer naming conventions determine **Intent Zones**.
- **Requirement:** The system parses the uploaded PSD and locks structural elements while exposing dynamic layers (Background, Price, CTA, Destination) to the marketer UI. 

### 4.5. Variant & Update Engine (DCO)
- **Sale Creatives:** The engine handles multi-artboard PSDs to output immediate 16:9, 1:1, and 9:16 renditions.
- **Lifecycle & Localization:** Enables real-time data-binding (e.g., user's city, current hotel price) without flattening the original PSD. Connects to Translation Sheets for automated multi-lingual copy injection.

### 4.6. Partner & Compliance Engine
- **Flow:** System analyzes the campaign for partner involvement (e.g., HDFC Bank integration). 
- **Requirement:** Rule-based logo snapping is enforced against the partner's brand registry. Provides real-time Compliance Indicators (Red/Yellow/Green) within the Live Preview. Sold-out or expired inventory instantly flags generated assets for retirement.

### 4.7. QA & Approval Workflow
- **Flow:** If an asset uses AI or violates a minor warning, it hits the Approval Inbox.
- **Requirement:** Reviewers can perform layer-level visual diffs natively in the browser. Web-based markup annotations must link directly to specific PSD layers/versions.

### 4.8. Publishing & CDN Integration
- **Flow:** Creator clicks "Publish".
- **Requirement:** Only upon strict approval does the system flatten the final outputs and distribute them to the CDN, while securely caching the editable parent PSD in the DAM.

### 4.9. Learning & Fatigue Detection (Creative Intelligence)
- **Feature:** "Creative Ancestry" tracks lineage. The system tags outputs based on CTR/Conversion. 
- **Action:** Triggers auto-alerts to creators when visual fatigue is detected on a live asset, recommending targeted component refreshes (e.g., "Keep layout, change the hook copy").

---

## 5. Summary of Guiding Principles
As we integrate these features into the Experience Hub, Product and Engineering must align on these dogmas:
- **The PSD is the absolute Source of Truth.**
- **Hierarchy matters more than flat files.**
- **Force reuse before generating.**
- **System guardrails are superior to written guidelines.**
- **Require confidence and compliance before publishing.**
- **Creators must feel technically assisted, not creatively controlled.**
