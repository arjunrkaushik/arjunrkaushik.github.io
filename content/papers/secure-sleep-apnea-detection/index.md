---
title: "Secure Sleep Apnea Detection with FHE and Deep Learning on ECG Signals"
weight: 17
tags: ["Privacy", "Homomorphic Encryption", "Medical AI"]
author: ["B. Yalavarthi", "<strong>Arjun Ramesh Kaushik</strong>", "T. Sharma", "C. Jutla", "Nalini Ratha"]
year: 2024
venue: "ICPR 2024"
summary: "Combines Fully Homomorphic Encryption with deep learning to detect sleep apnea from ECG signals without exposing patient data."
cover:
    image: "cover.svg"
    alt: "Decorative illustration of the paper's research theme"
    relative: true
---

##### Venue

2024 27th International Conference on Pattern Recognition (ICPR), Kolkata, India

---

##### Links

+ Paper and code: coming soon

---

##### Problem

AI can help diagnose **sleep apnea from ECG signals**, but patients may not trust cloud services that could misuse or expose their medical data.

##### Method

+ Runs a deep learning model on **encrypted ECG data** using **Fully Homomorphic Encryption**, so the data is never decrypted.
+ Optimizes key operations (convolution, activation functions, pooling and fully connected layers) to make encrypted processing faster and cheaper.

##### Results

+ **99.56%** effective at detecting sleep apnea on a de-identified research ECG dataset.

##### Takeaway

Accurate medical AI and strong data privacy do not have to be traded off against each other.

---

##### In the news

+ [University at Buffalo News: privacy enhancement for AI-powered medical data](https://www.buffalo.edu/news/releases/2024/12/medical-data-encryption-ai.html)

---
