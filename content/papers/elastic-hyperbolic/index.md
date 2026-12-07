---
title: "Elastic Representations via Hyperbolic Geometry"
weight: 1
tags: ["Hyperbolic Geometry", "Representation Learning", "Efficient ML"]
author: ["<strong>Arjun Ramesh Kaushik</strong>", "R. Chakraborty", "Nalini Ratha", "Venu Govindaraju"]
year: 2026
venue: "NeurIPS 2026"
venueURL: "https://neurips.cc/"
summary: "An efficient solution to adaptive embedding sizes that improves on Matryoshka Representation Learning, achieving 8% higher accuracy with 30x less training time."
cover:
    image: "cover.svg"
    alt: "Decorative illustration of the paper's research theme"
    relative: true
---

##### Venue

[Annual Conference on Neural Information Processing Systems (NeurIPS) 2026](https://neurips.cc/)

---

##### Links

+ [arXiv](https://arxiv.org/abs/2611.11001)
+ Code: coming soon

---

##### Problem

Fixed-size embeddings cannot adapt to different compute or storage budgets. Matryoshka Representation Learning (MRL) learns nested embeddings, but it requires expensive retraining of the encoder. Sparse alternatives need much larger dimensionality, and prior work only looks at compressing embeddings, not expanding them.

##### Method

+ **HERL** trains a lightweight MLP adaptor on top of a **frozen** encoder.
+ The adaptor maps embeddings onto a **Lorentzian hyperboloid** and is trained with a hyperbolic contrastive objective.
+ The result is a set of nested embeddings that can be **compressed or expanded** (8 to 8192 dimensions) without retraining the encoder.

##### Results

+ About **8% higher accuracy at 30x less training time** than MRL.
+ Training the full 8–8192-dimension range on ImageNet-1k takes about **2 hours on one H100**, compared with about 60 hours on four H100s for MRL.
+ ImageNet-1k linear probe at 8 dimensions: **73.52** vs. 66.63 for MRL. 1-NN at 8 dimensions: 63.90 vs. 62.19.
+ Text (MTEB): on MTOPIntent, a 32-dimension HERL embedding scores 94.39, above the full 4096-dimension NV-Embed-V2 (93.58). Supervised HERL reaches state-of-the-art clustering on BiorxivP2P, BiorxivS2S and TwentyNews.

##### Takeaway

Hyperbolic geometry gives a natural home for nested, elastic representations: a small adaptor on a frozen model is enough to get embeddings of any size, at a fraction of MRL's training cost.

---
