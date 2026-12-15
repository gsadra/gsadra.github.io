---
title: "Hands-On Machine Learning: From Data to Decisions"
description: "A look at Aurélien Géron's Hands-On Machine Learning with Scikit-Learn and PyTorch: its structure, prerequisites, and use for engineering problems."
date: 2026-12-15
tags: ["Books", "Machine Learning"]
---

<figure class="book">
  <img
    src="/images/blog/hands-on-machine-learning.jpg"
    alt="Book cover of Hands-On Machine Learning with Scikit-Learn and PyTorch by Aurélien Géron: an orangutan hanging from a branch, with the O'Reilly logo."
    width="381"
    height="500"
    decoding="async"
  />
  <figcaption>
    <span class="book__title">Hands-On Machine Learning with Scikit-Learn and PyTorch</span>
    <span class="book__meta">Aurélien Géron · O'Reilly, first edition, 2025</span>
    <span class="book__links">
      <span class="book__link-row">
        <span class="book__label">Source</span>
        <a href="https://ageron.github.io/" target="_blank" rel="noopener noreferrer">Author's site</a>
      </span>
      <span class="book__link-row">
        <span class="book__label">Buy</span>
        <a href="https://www.oreilly.com/library/view/hands-on-machine-learning/9798341607972/" target="_blank" rel="noopener noreferrer">O'Reilly</a>
        <a href="https://www.amazon.com/dp/B0F2SG98Q9" target="_blank" rel="noopener noreferrer">Amazon</a>
        <a href="https://bookshop.org/p/books/hands-on-machine-learning-with-scikit-learn-and-pytorch-concepts-tools-and-techniques-to-build-intelligent-systems-aur-lien-g-ron/6bdec84eee6b63de?ean=9798341607989" target="_blank" rel="noopener noreferrer">Bookshop.org</a>
      </span>
    </span>
  </figcaption>
</figure>

Factories, warehouses and service networks all produce data: sensor readings, defect logs, demand histories, waiting times. Turning that data into decisions that hold up is harder. Aurélien Géron's *Hands-On Machine Learning with Scikit-Learn and PyTorch* (O'Reilly, first edition, October 2025) is a practical guide to that work.

Géron is a machine learning consultant and a former Google engineer. He led YouTube's video classification team. This 2025 book is the first edition of the PyTorch version of his earlier work; three earlier editions used TensorFlow. It starts with basic concepts and builds toward working code. Scikit-Learn, a Python library for classical machine learning, covers the first part: an end-to-end project, classification, decision trees and unsupervised methods such as clustering and anomaly detection. PyTorch, a framework for deep learning, covers the second: building neural networks, computer vision, sequences and time series, transformers, and reinforcement learning, which trains an agent through trial and reward.

The order of the chapters matters. A reader frames a problem, picks a performance measure and diagnoses failure before settling on a method. The book also explains overfitting: a model that memorizes its training data will do poorly on new cases.

Industrial engineering applications sit outside the book, but many of its methods transfer. Demand forecasting, quality analysis, predictive maintenance and process monitoring are prediction problems of this kind. Machine learning does not guarantee better decisions. Results depend on sound data, a well-defined problem and honest evaluation.

O'Reilly rates the book for intermediate to advanced readers. The preface asks for some Python experience and familiarity with NumPy, Pandas and Matplotlib, and it offers tutorials to close the gaps. Basic linear algebra helps. Readers who want only intuition can focus on the explanatory sections.

The code is available as notebooks. Run them, then change them. A single metric can hide a weak model, and the explanations help a reader decide what to try next.
