---
title: Master Roadmap v2.0 (2026–2028+)
description: Dual-scale progressive plan (Urban Patio Home and Rural Homestead) covering the 6 Core Pillars of Off-Grid Self-Reliance for Bolivia's tropical lowlands.
sidebar:
  order: 1
---

The master source file for this roadmap lives in the repository root (`ROADMAP.md`) and drives our **GitHub Issues** and numbered session handoffs.

## Two Progressive Scales in Bolivia's Lowlands (Santa Cruz · Beni · Pando)

Roadmap **v2.0** structures all research, DIY builds, and self-paced courses across **two complementary scales** tailored to the hot-humid tropical climate, wet/dry seasonality, and southern cold fronts (*surazos*) of eastern and northern Amazonian Bolivia:

1. **Scale A — Urban or Peri-Urban Home with Patio/Yard:** compact, low-cost, neighbor-friendly (low-smoke) technologies to withstand LPG cylinder shortages, power blackouts, or water and internet disruptions.
2. **Scale B — Rural Homestead / Self-Reliant Farm (*Quinta* or *Finca*):** full circular integration of the **6 Core Pillars of Off-Grid Self-Reliance** to operate 365 days a year independent of municipal utilities.

---

## The 6 Core Pillars of Off-Grid Self-Reliance (Urban → Rural)

| Pillar | Scale A: Urban Patio Home | Scale B: Rural Homestead | Phase |
| :--- | :--- | :--- | :--- |
| **1. Safe Water** | Roof catchment (`1–2.5 m³`) + ceramic filter + WAPI / SODIS | Rainwater harvesting (`10–30 m³`) + DC solar well/stream + BioSand + carbon + boil/UV | **Phase 3** |
| **2. Power & Heat** | LPG-free cooking matrix (Course 01) + modular `12/24 V` LiFePO4 solar + SPD | Co-digestion biogas + `24/48 V` LiFePO4 solar + backup generator + SPD/IP65 | **Phases 1 & 3** |
| **3. Food & Storage** | Patio beds/containers + Haybox + solar dryer + core dry pantry | Drained raised beds, seeds, small livestock ↔ biodigester, canning, drying, ferments & hermetic grains | **Phases 1 & 4** |
| **4. Passive Housing** | West-facing shade, reflective light roof & cross-ventilation | `1.5–2 m` verandas, ventilated insulated roof, flood/termite stilts & South *surazo* windbreak | **Phase 5** |
| **5. Sanitation & Hygiene** | `> 65 °C` hot-hold rule, `4–6 h` blackout discard rule & mosquito control | UDDT dry toilet or safe septic (`≥ 30 m`), grease trap + banana-circle biofilter & food safety | **Phase 4** |
| **6. Offline Comms** | Kiwix + local site (`3-2-1` backup) + offline Bolivia maps + basic radio | Organic Maps/OsmAnd, solar LoRa/Meshtastic mesh node, VHF/UHF/HF radios & satellite SOS | **Phases 2 & 5** |

---

## Schedule & Current Phase Status (2026–2028+)

| Phase | Horizon | Current Status | Verifiable Deliverables & Milestones |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Dec 2026 | **Completed (100%)** | Zero-cost (USD 0) bilingual Astro 7 + Starlight platform, Study Mode (`Alt+S`), responsive mobile cards, and clean PDF library printing. |
| **Phase 1** | Jan–Mar 2027 | **Theory/DIY 100% · In Lab** | **Course 01 complete (6/6 lessons)** + Research Papers 01–03 + **7 offline DIY Guides**; live home-lab measurements `LAB-001` through `LAB-006` underway. |
| **Phase 2** | Feb–Apr 2027 | **Completed (100%)** | **53+ verified resources** + **84 bilingual A–Z glossary terms** (with English analogies & lowland notes) + `3-2-1` Archive Guide + **PDF Library (Cloudflare R2 bucket provisioned + FlashDrive builder)** + English Base Parity (`Issue #11`). |
| **Phase 3** | Apr–Aug 2027 | **Completed (100%)** | **Research Paper 04 (PVGIS/AETN)** + **Course 02 (Off-Grid Solar 6/6 + 2 DIY guides)** + **Course 03 (Year-Round Safe Water 6/6 + 2 DIY guides)** + **Research Paper 05 (Electric Mobility)** completed and verified. |
| **Phase 4** | Sep–Dec 2027 | **Completed / Active** | **Course 04 (Tropical Garden, Small Livestock ↔ Biogas, Safe Canning, Solar Drying, Fermentation & Hermetic Grains)** and **Course 05 (UDDT Dry Toilet, Greywater Biofilters & 4–6 h Blackout Rule)** + **4 new DIY guides** (15 total). |
| **Phase 5** | Jan–May 2028 | **Planned (Next)** | **Course 06 (Passive Tropical Bioclimatic Housing & *Surazo* Protection)** and **Course 07 (Offline Bolivia Maps, Solar Meshtastic LoRa Mesh, VHF/UHF/HF Radios & Satellite SOS)**. |
| **Phase 6** | Jun–Dec 2028 | **Planned** | **Real-world resilience drills** (7 days LPG-free, 72 h grid blackout, and 7-day 6-pillar rural operation) + **Master Offline Manual v2.0**. |

---

## Circular Lowland Synergies (Why the 6 Pillars Multiply Together)

On a rural or peri-urban property in Santa Cruz, Beni, or Pando, designing all 6 pillars together slashes both upfront cost and daily labor:

1. **Small Livestock ↔ Biodigester ↔ Fertile Soil (*Terra Preta*):** Chickens, ducks, or rabbits supply steady daily manure that stabilizes a mesophilic biodigester at `25–35 °C` (`2–3 h/day` of clean cooking gas); the resulting liquid **biol** is mixed with **biochar** harvested from your TLUD stove and compost to build deep, rain-resistant fertility in raised beds and orchards.
2. **Bioclimatic Roof ↔ Rainwater Harvesting ↔ Productive Biofilter:** A cool, wide-overhang roof (`1.5–2 m` verandas) passively shades the home, captures over `100,000 L/year` of rainwater per `100 m²` into sealed cisterns, and—after passing through the kitchen grease trap—routes greywater underground to irrigate banana and sugarcane circles with zero standing puddles for mosquitoes.
3. **Low Thermal Electricity Demand ↔ Compact Solar System:** By solving cooking (Haybox + Solar + Clean Biomass/Biogas), cooling (passive tropical architecture), and food preservation (solar drying, safe canning, lacto-fermentation, and hermetic dry grains) without wasting electricity on resistive heat, your **LiFePO4** solar bank and backup generator can be **3× more affordable** while comfortably powering water pumping, critical cold storage, lighting, tools, and your solar **Meshtastic / VHF–HF** communications node.

---

## Immediate Next Steps

1. **Build your self-contained Offline FlashDrive (Phase 2 live):** Run `npm run build:flashdrive -- --out /path/to/usb --pack core` (or browse the free `10 GB` **Cloudflare R2** library in the [PDF Library](/offgrid-home-lab/compendium/biblioteca-pdf/)).
2. **Physical Home-Lab Validation (`Issue #2`):** Execute and record `LAB-001` (LPG baseline audit) and `LAB-002` (Haybox cooling curve) using the printable field log in the [Home Lab Log](/offgrid-home-lab/lab/).
3. **Launch Phase 5 (Passive Tropical Housing & Offline Communications):** Prepare **Course 06 (Bioclimatic Lowland Shelter & *Surazo* Shielding)** and **Course 07 (Offline Maps, Solar Meshtastic LoRa, VHF/UHF/HF & Satellite SOS)** to complete all 6 pillars ahead of Phase 6 real-world drills.
