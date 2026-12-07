---
title: "Enhancing Privacy and Security of Autonomous UAV Navigation"
weight: 15
tags: ["Privacy", "Homomorphic Encryption", "Autonomous Navigation"]
author: ["V. Aggarwal", "<strong>Arjun Ramesh Kaushik</strong>", "C. Jutla", "Nalini Ratha"]
year: 2024
venue: "IEEE CAI 2024"
summary: "Studies how to make autonomous UAV navigation private and secure."
cover:
    image: "cover.svg"
    alt: "Decorative illustration of the paper's research theme"
    relative: true
---

##### Venue

2024 IEEE Conference on Artificial Intelligence (CAI), Singapore

---

##### Links

+ [arXiv](https://arxiv.org/abs/2404.17225)
+ Code: coming soon

---

##### Problem

Autonomous UAVs rely on wireless links and deep learning, which exposes them to **eavesdropping, man-in-the-middle attacks, membership inference and data reconstruction**.

##### Method

+ Combines **reinforcement learning** with **Fully Homomorphic Encryption**, so the UAV can run inference on **encrypted camera video** without decrypting it.
+ Adapts convolutional and fully connected networks, activation functions, and the OpenAI Gym library to work in the encrypted domain.

##### Results

+ Preserves security and privacy with **negligible loss in navigation performance**.

##### Takeaway

Fully encrypted inference is feasible for autonomous navigation.

---
