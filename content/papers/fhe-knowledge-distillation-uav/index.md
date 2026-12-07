---
title: "Towards Building Secure UAV Navigation with FHE-Aware Knowledge Distillation"
weight: 16
tags: ["Privacy", "Homomorphic Encryption", "Knowledge Distillation", "Autonomous Navigation"]
author: ["<strong>Arjun Ramesh Kaushik</strong>", "C. Jutla", "Nalini Ratha"]
year: 2025
venue: "IEEE CAI 2025"
summary: "A Fully Homomorphic Encryption driven framework that allows efficient and secure UAV navigation."
cover:
    image: "cover.svg"
    alt: "Decorative illustration of the paper's research theme"
    relative: true
---

##### Venue

2025 IEEE Conference on Artificial Intelligence (CAI), Santa Clara, California, USA

---

##### Links

+ [arXiv](https://arxiv.org/abs/2411.00403)
+ Code: coming soon

---

##### Problem

Fully Homomorphic Encryption can keep UAV trajectories private, but its **computational overhead** makes encrypted inference very slow.

##### Method

+ An **Actor-Critic** reinforcement learning model is trained in the AirSim simulator and run under the **CKKS** FHE scheme.
+ **FHE-aware knowledge distillation** compresses the network in two steps (Teacher to Student1 to Student2) to cut encrypted inference time.

##### Results

+ **18x speedup** in encrypted inference.
+ R² of 0.9499 for the distilled student, versus 0.9631 for the original model.

##### Takeaway

Distilling models with FHE in mind makes secure navigation an order of magnitude faster at a small accuracy cost.

---
