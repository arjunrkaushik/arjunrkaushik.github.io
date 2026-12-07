---
title: "Detecting Synthetic Radiology Reports using Style Disentanglement"
weight: 6
tags: ["AI-generated Text Detection", "Medical AI", "Language Models"]
author: ["T. Ranga", "<strong>Arjun Ramesh Kaushik</strong>", "Nalini Ratha"]
year: 2026
venue: "NeurIPS 2026 Workshop"
venueURL: "https://neurips.cc/"
summary: "Proposes a method and a dataset for detecting AI-generated radiology reports."
cover:
    image: "cover.svg"
    alt: "Decorative illustration of the paper's research theme"
    relative: true
---

##### Venue

[Annual Conference on Neural Information Processing Systems (NeurIPS) Workshop 2026](https://neurips.cc/)

---

##### Links

+ Paper and code: coming soon

---

##### Problem

AI-generated, fake radiology reports could be used for **insurance fraud** or falsified disability and malpractice claims, and there were no tools to tell them apart from reports written by radiologists.

##### Method

+ A **BERT–Mamba detection model** that **disentangles a report's writing style from its clinical content**.
+ A new dataset of about **14,000 pairs** of radiologist-written and AI-generated chest X-ray reports (findings section), covering text-to-text generation (LLMs paraphrasing real reports) and image-to-text generation (medical vision-language models writing reports from radiographs).

##### Results

+ Matthews correlation coefficient between **92% and 100%** in both text-to-text and image-to-text settings.
+ Over **99% accuracy** on text-to-text detection, even when AI outputs closely resemble the originals.
+ Also detects reports from LLMs not seen during training.

##### Takeaway

Separating style from content is an effective way to spot synthetic medical text, and it generalizes to new generators.

---

##### In the news

+ [University at Buffalo News: research on detecting AI-generated radiology reports](https://www.buffalo.edu/news/releases/2026/03/fake-radiology-reports-generated-by-artificial-intelligence-ai.html)

---
