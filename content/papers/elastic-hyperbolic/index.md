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
    image: "fig-geometry.png"
    alt: "Figure from the paper"
    hiddenInSingle: true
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

{{< figure src="fig-geometry.png" alt="Why flat space runs out of room" caption="Why flat space runs out of room: in Euclidean space the leaves of a hierarchy collide, while hyperbolic space has room that grows with the radius." align="center" >}}

##### Method

+ **HERL** trains a lightweight MLP adaptor on top of a **frozen** encoder.
+ The adaptor maps embeddings onto a **Lorentzian hyperboloid** and is trained with a hyperbolic contrastive objective.
+ The result is a set of nested embeddings that can be **compressed or expanded** (8 to 8192 dimensions) without retraining the encoder.

{{< figure src="fig-method.png" alt="HERL" caption="HERL: the encoder stays frozen and only a lightweight adaptor is trained, with a hyperbolic InfoNCE loss." align="center" >}}

##### Results

+ About **8% higher accuracy at 30x less training time** than MRL.
+ Training the full 8–8192-dimension range on ImageNet-1k takes about **2 hours on one H100**, compared with about 60 hours on four H100s for MRL.
+ ImageNet-1k linear probe at 8 dimensions: **73.52** vs. 66.63 for MRL. 1-NN at 8 dimensions: 63.90 vs. 62.19.
+ Text (MTEB): on MTOPIntent, a 32-dimension HERL embedding scores 94.39, above the full 4096-dimension NV-Embed-V2 (93.58). Supervised HERL reaches state-of-the-art clustering on BiorxivP2P, BiorxivS2S and TwentyNews.

<div class="fig-row fig-row-3">
<figure>
<p class="fig-row-title">ImageNet-1k: linear probe</p>
<img src="fig-linear-probe.png" alt="ImageNet-1k linear-probe top-1 accuracy across embedding dimensions" loading="lazy">
</figure>
<figure>
<p class="fig-row-title">ImageNet-1k: 1-NN retrieval</p>
<img src="fig-1nn.png" alt="1-NN retrieval accuracy over a 1.3M-image database across embedding dimensions" loading="lazy">
</figure>
<figure>
<p class="fig-row-title">Text: MTEB tasks</p>
<img src="fig-text-results.png" alt="MTEB classification, clustering and retrieval scores for NV-Embed-V2, Stella-1.5B, HERL 32-D and HERL 8192-D" loading="lazy">
</figure>
</div>
<p class="fig-row-caption">Left and middle: ImageNet-1k linear-probe accuracy and 1-NN retrieval over a 1.3M-image database across embedding dimensions, for supervised and unsupervised HERL vs. MRL and the frozen 2048-D encoder. Right: MTEB classification, clustering and retrieval scores, with 32-D and 8192-D HERL embeddings vs. NV-Embed-V2 and Stella-1.5B.</p>

##### Takeaway

Hyperbolic geometry gives a natural home for nested, elastic representations: a small adaptor on a frozen model is enough to get embeddings of any size, at a fraction of MRL's training cost.

---
