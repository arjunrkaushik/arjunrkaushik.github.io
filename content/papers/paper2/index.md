---
title: "Forget Less by Learning from Parents through Hierarchical Relationships"
weight: 2
tags: ["Continual Learning", "Catastrophic Forgetting", "Diffusion Models", "Hyperbolic Geometry"]
author: ["<strong>Arjun Ramesh Kaushik</strong>", "Naresh Kumar Devulapally", "Vishnu Suresh Lokhande", "Nalini Ratha", "Venu Govindaraju"]
year: 2026
venue: "AAAI 2026"
venueURL: "https://aaai.org/conference/aaai/aaai-26/"
summary: "Introduces hierarchical parent-child concept relationships in hyperbolic space so that new concepts inherit from previously learned ones, further reducing catastrophic forgetting in custom text-to-image diffusion models."
cover:
    image: "cover.svg"
    alt: "Decorative illustration of the paper's research theme"
    relative: true
---

##### Venue

[AAAI Conference on Artificial Intelligence 2026](https://aaai.org/conference/aaai/aaai-26/)

---

##### Links

+ [arXiv](https://arxiv.org/abs/2601.01892)
+ Code: coming soon

---

##### Problem

Custom Diffusion Models personalize text-to-image generation, but when they learn new concepts one after another they **forget earlier ones**. Existing methods try to minimize interference between concepts and ignore the ways concepts could help each other.

##### Method

+ **FLLP (Forget Less by Learning from Parents)** embeds concept representations in **hyperbolic space** (a Lorentzian manifold), which naturally models tree-like hierarchies.
+ It defines **parent-child relationships**: previously learned concepts act as parents that guide the adaptation to new child concepts.
+ This preserves earlier knowledge while continually integrating new concepts.

##### Results

+ Evaluated on **three public datasets and one synthetic benchmark**, with consistent improvements in robustness and generalization.
+ Builds on our WACV 2026 work (FL2T) and further improves concept retention.

##### Takeaway

Organizing concepts as a hierarchy, and letting old concepts teach new ones, turns inter-concept interaction from a source of forgetting into a source of retention.

---

##### Abstract

Custom Diffusion Models (CDMs) offer impressive capabilities for personalization in generative modeling, yet they remain vulnerable to catastrophic forgetting when learning new concepts sequentially. Existing approaches primarily focus on minimizing interference between concepts, often neglecting the potential for positive inter-concept interactions. In this work, we present Forget Less by Learning from Parents (FLLP), a novel framework that introduces a parent-child inter-concept learning mechanism in hyperbolic space to mitigate forgetting. By embedding concept representations within a Lorentzian manifold, naturally suited to modeling tree-like hierarchies, we define parent-child relationships in which previously learned concepts serve as guidance for adapting to new ones. Our method not only preserves prior knowledge but also supports continual integration of new concepts. We validate FLLP on three public datasets and one synthetic benchmark, showing consistent improvements in both robustness and generalization.

---
