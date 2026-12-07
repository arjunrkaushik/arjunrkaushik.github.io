---
title: "Shielding Latent Representations from Privacy Attacks"
weight: 11
tags: ["Privacy", "Biometrics", "Homomorphic Encryption", "Representation Learning"]
author: ["<strong>Arjun Ramesh Kaushik</strong>*", "B. Yalavarthi*", "A. Ross", "V. Boddeti", "Nalini Ratha"]
year: 2025
venue: "FG 2025"
summary: "Extends an encrypted face-recognition template with Matryoshka Representation Learning to compress embeddings before encryption, cutting inference cost by 7.5x."
cover:
    image: "cover.svg"
    alt: "Decorative illustration of the paper's research theme"
    relative: true
---

##### Venue

2025 IEEE 19th International Conference on Automatic Face and Gesture Recognition (FG), Clearwater, USA

---

##### Links

+ [arXiv](https://arxiv.org/abs/2505.12688)
+ Code: coming soon

---

##### Problem

Face embeddings can reveal sensitive attributes such as **age, gender and ethnicity**, even when they are only meant for identity matching.

##### Method

+ A layered defense: embeddings are **compressed** with Matryoshka Representation Learning, **encrypted with Fully Homomorphic Encryption**, and then passed through an **irreversible hashing** step.
+ Compression before encryption keeps the cost of encrypted processing low.

##### Results

+ Evaluated on **two datasets with two face encoders**, outperforming several existing privacy-protection approaches while keeping face identification working.
+ Compression cuts encrypted inference cost by **7.5x**.

##### Takeaway

Compressing before encrypting makes strong cryptographic protection of face templates practical.

---

<small>\* Equal contribution.</small>
