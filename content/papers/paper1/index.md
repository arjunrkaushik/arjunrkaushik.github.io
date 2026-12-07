---
title: "Learning Action Hierarchies via Hybrid Geometric Diffusion"
weight: 5
tags: ["Video Understanding", "Action Segmentation", "Diffusion Models", "Hyperbolic Geometry"]
author: ["<strong>Arjun Ramesh Kaushik</strong>", "Nalini Ratha", "Venu Govindaraju"]
year: 2026
venue: "WACV 2026"
venueURL: "https://wacv.thecvf.com/"
summary: "A hybrid Euclidean-hyperbolic diffusion model that learns action hierarchies for temporal action segmentation, improving performance by about 3% with 5x faster inference."
cover:
    image: "fig-method.png"
    alt: "Figure from the paper"
    hiddenInSingle: true
    relative: true
---

##### Venue

[IEEE/CVF Winter Conference on Applications of Computer Vision (WACV) 2026](https://wacv.thecvf.com/)

---

##### Links

+ [arXiv](https://arxiv.org/abs/2601.01914)
+ Code: coming soon

---

##### Problem

Temporal action segmentation assigns an action label to every frame of a video. Human actions unfold at **multiple levels of abstraction**, but current methods, including iterative refinement approaches, treat actions as a flat set in Euclidean space.

##### Method

+ **HybridTAS** adds a **hybrid of Euclidean and hyperbolic geometry** to the denoising process of a diffusion model.
+ Hyperbolic space captures the tree-like hierarchy of actions.
+ Denoising runs **coarse-to-fine**: high diffusion timesteps are guided by abstract, high-level action categories, and low timesteps refine fine-grained action classes.

{{< figure src="fig-method.png" alt="Stage 1 learns action anchors in hyperbolic space, and Stage 2 refines the denoising path. Right" caption="Stage 1 learns action anchors in hyperbolic space, and Stage 2 refines the denoising path. Right: the HybridTAS architecture." align="center" >}}

##### Results

+ State-of-the-art results on **GTEA, 50Salads and Breakfast**.
+ About **3% better** performance with **5x faster inference**.

{{< figure src="fig-results.png" alt="Qualitative comparison with DiffAct" caption="Qualitative comparison with DiffAct: learned embeddings in Euclidean vs. hyperbolic space (left), and predicted segmentations against the ground truth (right)." align="center" >}}

##### Takeaway

Matching the diffusion schedule to the action hierarchy, from coarse to fine, makes segmentation both more accurate and faster.

---

##### Abstract

Temporal action segmentation is a critical task in video understanding, where the goal is to assign action labels to each frame in a video. While recent advances leverage iterative refinement-based strategies, they fail to explicitly utilize the hierarchical nature of human actions. In this work, we propose HybridTAS - a novel framework that incorporates a hybrid of Euclidean and hyperbolic geometries into the denoising process of diffusion models to exploit the hierarchical structure of actions. Hyperbolic geometry naturally provides tree-like relationships between embeddings, enabling us to guide the action label denoising process in a coarse-to-fine manner: higher diffusion timesteps are influenced by abstract, high-level action categories (root nodes), while lower timesteps are refined using fine-grained action classes (leaf nodes). Extensive experiments on three benchmark datasets, GTEA, 50Salads, and Breakfast, demonstrate that our method achieves state-of-the-art performance, validating the effectiveness of hyperbolic-guided denoising for the temporal action segmentation task.

---
