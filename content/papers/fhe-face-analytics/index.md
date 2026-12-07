---
title: "Enhancing Privacy in Face Analytics Using Fully Homomorphic Encryption"
weight: 12
tags: ["Privacy", "Biometrics", "Homomorphic Encryption"]
author: ["B. Yalavarthi*", "<strong>Arjun Ramesh Kaushik</strong>*", "A. Ross", "V. Boddeti", "Nalini Ratha"]
year: 2024
venue: "FG 2024"
venueURL: "https://doi.org/10.1109/FG59268.2024.10581983"
summary: "A synergistic combination module using Fully Homomorphic Encryption that reduces soft-biometric leakage to random chance while preserving identity verification performance."
cover:
    image: "cover.svg"
    alt: "Decorative illustration of the paper's research theme"
    relative: true
---

##### Venue

[2024 IEEE 18th International Conference on Automatic Face and Gesture Recognition (FG), Istanbul, Türkiye, pp. 1-9](https://doi.org/10.1109/FG59268.2024.10581983)

---

##### Links

+ [arXiv](https://arxiv.org/abs/2404.16255)
+ [Paper (IEEE Xplore)](https://doi.org/10.1109/FG59268.2024.10581983)

---

##### Problem

Face recognition stores embeddings as templates, and these can leak information or even be used to reconstruct the face. Existing template protection still leaks **soft biometrics** such as age, gender and race.

##### Method

+ Combines **Fully Homomorphic Encryption** with **PolyProtect**, a template protection scheme based on multivariate polynomial transformations.
+ Embeddings are compressed and encrypted with FHE, then converted into a secure PolyProtect template.

##### Results

+ Reduces soft-biometric leakage to **chance level** while preserving identity verification accuracy.
+ The template is irreversible and unlinkable.

##### Takeaway

Pairing encryption with template protection closes the soft-biometric leak without hurting recognition.

---

<small>\* Equal contribution.</small>
