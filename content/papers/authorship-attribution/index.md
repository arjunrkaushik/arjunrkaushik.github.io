---
title: "Enhancing Authorship Attribution through Embedding Fusion: A Novel Approach with Masked and Encoder-Decoder Language Models"
weight: 14
tags: ["AI-generated Text Detection", "Language Models"]
author: ["<strong>Arjun Ramesh Kaushik</strong>", "S. Rufus", "Nalini Ratha"]
year: 2024
venue: "ICPR 2024"
venueURL: "https://doi.org/10.1007/978-3-031-78495-8_29"
summary: "A framework that processes fused text embeddings through the lens of an image to tell AI-generated text from human-authored text."
cover:
    image: "cover.svg"
    alt: "Decorative illustration of the paper's research theme"
    relative: true
---

##### Venue

[2024 27th International Conference on Pattern Recognition (ICPR), Kolkata, India](https://doi.org/10.1007/978-3-031-78495-8_29)

---

##### Links

+ [arXiv](https://arxiv.org/abs/2411.00411)
+ [Paper (Springer)](https://doi.org/10.1007/978-3-031-78495-8_29)

---

##### Problem

Telling **AI-generated text** apart from human writing is important for limiting phishing, disinformation and academic dishonesty.

##### Method

+ **Embedding fusion**: embeddings from pretrained language models are concatenated, reshaped into a **2D image**, and classified with a **CNN**.
+ Combining **masked** and **encoder-decoder** language models works best. Adding autoregressive model embeddings can hurt.

##### Results

+ **Over 96% accuracy** and **MCC above 0.93** on a balanced dataset of text from five well-known LLM families.
+ Best configurations reach 99.95% accuracy on the Human vs. LLM text corpus and 99.45% on the SQuAD subset of the Deepfake text detection dataset.

##### Takeaway

Looking at fused text embeddings through the lens of an image is a simple and strong detector of machine-written text.

---
