---
title: "Forget Less by Learning Together through Concept Consolidation"
weight: 3
tags: ["Continual Learning", "Catastrophic Forgetting", "Diffusion Models"]
author: ["<strong>Arjun Ramesh Kaushik</strong>", "Naresh Kumar Devulapally", "Vishnu Suresh Lokhande", "Nalini Ratha", "Venu Govindaraju"]
year: 2026
venue: "WACV 2026"
venueURL: "https://wacv.thecvf.com/"
summary: "A novel framework to mitigate catastrophic forgetting through positive inter-concept interactions in text-to-image diffusion models, reducing forgetting by 4% over the prior state of the art."
cover:
    image: "fig-method.jpg"
    alt: "Figure from the paper"
    hiddenInSingle: true
    relative: true
---

##### Venue

[IEEE/CVF Winter Conference on Applications of Computer Vision (WACV) 2026](https://wacv.thecvf.com/)

---

##### Links

+ [arXiv](https://arxiv.org/abs/2601.01963)
+ Code: coming soon

---

##### Problem

Custom Diffusion Models suffer from **catastrophic forgetting** when they keep learning new concepts. Most prior work assumes concepts arrive in a fixed sequential order and treats interactions between concepts only as interference to be minimized.

##### Method

+ **FL2T (Forget Less by Learning Together)** learns concepts **concurrently and in any order**.
+ A **set-invariant inter-concept learning module** uses proxies to guide feature selection across concepts.
+ This inter-concept guidance helps retain old concepts and transfer knowledge to new ones.

{{< figure src="fig-method.jpg" alt="FL2T" caption="FL2T: train per-concept models to get stable concept embeddings, then consolidate all concepts into one model with a proxy-guided inter-concept module." align="center" >}}

##### Results

+ Across **ten incremental tasks on three datasets**, FL2T improves average Image Alignment scores by **at least 2%**.
+ Reduces forgetting by about **4%** over the prior state of the art.

{{< figure src="fig-results.jpg" alt="Qualitative comparison with CIDM" caption="Qualitative comparison with CIDM: FL2T keeps the concept's identity and follows the prompt more faithfully." align="center" >}}

##### Takeaway

Concepts learned together can act as catalysts for each other: positive inter-concept interaction is a practical lever against forgetting in personalized diffusion models.

---

##### Abstract

Custom Diffusion Models (CDMs) have gained significant attention due to their remarkable ability to personalize generative processes. However, existing CDMs suffer from catastrophic forgetting when continuously learning new concepts. Most prior works attempt to mitigate this issue under the sequential learning setting with a fixed order of concept inflow and neglect inter-concept interactions. In this work, we propose a novel framework - Forget Less by Learning Together (FL2T) - that enables concurrent and order-agnostic concept learning while addressing catastrophic forgetting. Specifically, we introduce a set-invariant inter-concept learning module where proxies guide feature selection across concepts, facilitating improved knowledge retention and transfer. By leveraging inter-concept guidance, our approach preserves old concepts while efficiently incorporating new ones. Extensive experiments, across three datasets, demonstrates that our method significantly improves concept retention and mitigates catastrophic forgetting, highlighting the effectiveness of inter-concept catalytic behavior in incremental concept learning of ten tasks with at least 2% gain on average Image Alignment scores.

---
