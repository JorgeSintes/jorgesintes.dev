---
title: CV
description:
  CV of Jorge Sintes, ML and systems engineer building instrument-control software and infrastructure in
  Copenhagen.
baseURL: "https://jorgesintes.dev/cv/"
cv:
  role: ML & Systems Engineer · Copenhagen
  summary: >-
    I build the software that runs Diasense's quantum diamond microscope: instrument control, the experiment
    workflow and the infrastructure around it. I work with the physics team to decide which nitrogen-vacancy
    (NV) sensing measurements we run and how, with machine learning for data analysis and reconstruction as
    the next step. Before that I built 3D pose-estimation tooling and ML infrastructure at Grazper
    Technologies.
  pdf: /files/jorge-sintes-cv.pdf
---

## Experience

{{< company_title companyName="Diasense" url="https://diasense.dk" logoLight="/company_logos/diasense_logo_light.svg" logoDark="/company_logos/diasense_logo_dark.svg" >}}

{{< position title="ML & Systems Engineer" duration="07/2026 - Present" >}}

- Build the instrument-control software for Diasense's **quantum diamond microscope**, from device drivers and
  microwave control to automated measurement sequences.
- Shape the **NV sensing** experiments with the physics team: proposing which measurements to run and deciding
  how to implement them, then building and running them.
- Created the team's **experiment workflow**, giving every measurement a reproducible environment and recorded
  data; now used daily across the lab.
- Set up and maintain the company's **internal infrastructure**: self-hosted services, secure remote access,
  monitoring and automated lab-machine provisioning.

{{< company_title companyName="Grazper Technologies" logoLight="/company_logos/grazper_logo_light.svg" logoDark="/company_logos/grazper_logo_dark.svg" >}}

{{< position title="Machine Learning Software Developer" duration="04/2023 - 06/2026" >}}

- Led the redesign of a legacy multi-camera annotation tool into a **FastAPI + Vue** web application for
  Grazper's **3D computer vision datasets** (several hours of multi-camera video), built around a **3D-first
  interaction model** for pose correction and review.
- Collaborated on fine-tuning **Ultralytics YOLO 2D pose-estimation models** on in-house multi-camera data,
  making them more robust to outlier poses through dataset preparation and augmentation improvements.
- Deployed vision models to **NVIDIA Jetson Orin** devices using **ONNX** and **TensorRT**.
- Co-designed and built an **auto-annotation pipeline** that converted **2D pose-estimation outputs** into
  track-consistent **3D annotations** using triangulation and **Kalman-filter smoothing**, reducing manual
  annotation work.
- Led the company's **migration from Gitea to GitHub**, establishing reproducible CI/CD workflows on
  containerized **self-hosted GitHub runners** for privacy-sensitive dataset and model pipelines
  ([write-up](/posts/self_hosted_github_runners/)).
- Deployed and maintained core internal platform infrastructure, including a **self-hosted package registry**,
  **Prometheus + Grafana** for observability, and **MLflow** for experiment tracking and model deployment
  workflows.
- Built a speech-driven internal prototype during a company hackathon, using voice segmentation,
  speech-to-text, and an internal **MCP** server to expose Grazper product commands to a local language-model
  agent.

{{< position title="Master Thesis Student" duration="07/2022 - 02/2023" >}}

- Researched methods to **improve 3D human pose estimation** using IoT sole-pressure sensors.
- Designed a supervised model predicting pressure signals to **attempt monocular 3D pose estimation without
  physical sensors**.
- Master's thesis:
  [Guiding 3D Human Pose Estimation using Feet Pressure Sensors](https://jorgesintes.dev/files/jorge-sintes-master-thesis.pdf).

{{< company_title companyName="Novo Nordisk" url="https://www.novonordisk.com" logoLight="/company_logos/novo_nordisk_logo.svg" logoDark="/company_logos/novo_nordisk_logo.svg" >}}

{{< position title="Data Science Student" duration="06/2021 - 07/2022" >}}

- Supported **HR Business Partners** at Novo Nordisk's largest production site with data-informed workforce
  decisions around **headcount tracking, hiring allocation, terminations, leave, and absence**.
- Built automated workflows for **data collection, cleaning, and reporting**, improving the reliability and
  usability of HR data for recurring operational follow-up.
- Developed dashboards and forecasting tools that helped **non-technical stakeholders** monitor workforce
  trends and planning needs.

{{< company_title companyName="DTU" url="https://www.dtu.dk" logoLight="/company_logos/dtu_logo_light.png" logoDark="/company_logos/dtu_logo_light.png" >}}

{{< position title="Teaching Assistant" duration="02/2021 - 06/2021" >}}

- Assisted teaching the course **02450 -- Introduction to Machine Learning and Data Mining**.
- Supervised weekly labs for **40+ students** and evaluated course projects.

---

## Projects

Here are some of the projects I've done in the past or I'm currently doing now:

{{< position title="PureGym MCP" url="/posts/building_a_puregym_mcp_server/" duration="03/2026 - 04/2026" >}}

Built a Python client and MCP server for PureGym by reverse-engineering the app's internal API and turning it
into a reusable automation layer. It provides an MCP interface for class search, booking management, live
center status, and opening hours for LLM clients and other agent tools. The code is on
[GitHub](https://github.com/JorgeSintes/puregym-mcp).

{{< position title="PureGym Telegram Bot" url="https://github.com/JorgeSintes/puregym-bot" duration="02/2026 - 03/2026" >}}

Built on top of the PureGym client above to automate bookings, send reminders, and manage classes from
Telegram.

{{< position title="ScaleGuru" url="https://scaleguru.jorgesintes.dev/" duration="02/2024 - 05/2024" >}}

A web tool for practicing musical scales and keys, designed for daily use in my own music practice. Built with
**TypeScript**, with ear-training and visualization features for structured instrument practice.

{{< position title="Bayesian Methods for EEG Decoding" url="https://github.com/JorgeSintes/CNN_EEG_signals" duration="02/2022 - 08/2022" >}}

Implementing and comparing the performance of different Bayesian Neural Networks
(Ensembles/SWA/SWAG/MultiSWAG) with state-of-the-art deep learning techniques in the task of classifying EEG
readings while the test subjects imagines performing a task.

{{< position title="Time-Series Anomaly Detection with VAE + GRU" url="/files/time-series-anomaly-detection-vae-gru.pdf" duration="04/2021 - 06/2021" >}}

Research project for DTU's Advanced Machine Learning course exploring ways of combining VAEs with RNNs to
detect anomalies in real-world time-series data from vehicle telemetry, including the design and training of
novel hybrid architectures. The code is on [GitHub](https://github.com/JorgeSintes/Advanced_Machine_Learning).

---

## Education

{{< position title="MSc in Mathematical Modelling and Computation" url="https://www.dtu.dk/english/education/graduate/msc-programmes/mathematical-modelling-and-computation" duration="09/2020 - 02/2023" org="[Technical University of Denmark (DTU)](https://www.dtu.dk/)" >}}

Graduate studies focused on machine learning, mathematical modelling, and scientific computing, with relevant
work in deep learning, Bayesian machine learning, algorithms and data structures, high-performance computing,
optimization, and stochastic processes.

{{< position title="BSc + MSc in General Engineering" url="https://www.upv.es/titulaciones/MUII/index-en.html" duration="09/2015 - 07/2020" org="[Polytechnic University of Valencia (UPV)](https://www.upv.es/)" >}}

Broad engineering education spanning mathematics, physics, electronics, mechanics, control systems, and
computation, providing a strong foundation for interdisciplinary software and machine learning work.

---

## Technical Skills

{{< skills title="Languages" >}}

- **Python**
- **TypeScript/JavaScript**
- Bash
- C/C++
- HTML/CSS
- LaTeX
- Matlab {{< /skills >}}

{{< skills title="Backend / APIs" >}}

- **FastAPI**
- **Pydantic**
- SQLAlchemy
- Alembic
- Flask
- WebSockets {{< /skills >}}

{{< skills title="Databases" >}}

- **PostgreSQL**
- SQL
- Data modeling
- DB migrations {{< /skills >}}

{{< skills title="Machine learning" >}}

- **PyTorch**
- **PyTorch Lightning**
- Ultralytics
- YOLO
- MLOps
- MLflow
- OpenCV
- ONNX
- TensorRT
- Scikit-learn
- FiftyOne {{< /skills >}}

{{< skills title="Agentic AI" >}}

- PydanticAI
- MCP servers
- Ollama
- OpenCode
- OpenAI Codex
- Open WebUI {{< /skills >}}

{{< skills title="Numerical" >}}

- **NumPy**
- Autograd
- SciPy {{< /skills >}}

{{< skills title="Infrastructure / DevOps" >}}

- **Docker**
- **Git**
- **GitHub Actions**
- self-hosted runners
- Linux
- Gitea (packages)
- Vim {{< /skills >}}

{{< skills title="Observability / Auth" >}}

- **Prometheus**
- **Grafana**
- Microsoft Entra ID
- OpenID Connect
- OAuth 2.0 {{< /skills >}}

{{< skills title="Data viz" >}}

- **Pandas**
- Matplotlib
- Plotly/Dash {{< /skills >}}

{{< skills title="Frontend" >}}

- **Vue**
- **Hugo**
- Pinia
- Three.js {{< /skills >}}

---

## About Me

{{< icontitle icon="music" title="Music" >}}

I play trombone in orchestras, jazz ensembles, and modern music bands. For me, music is about sharing
something I love with other people, and staying creative through improvisation.

{{< icontitle icon="running" title="Sports" >}}

I stay active through running, cycling, strength training, and occasional bouldering, mainly to stay healthy,
challenge myself and enjoy the social side of training.

{{< icontitle icon="globe" title="Languages" >}}

Spanish and Catalan (native), English (professional).

{{< icontitle icon="address-card" title="References" >}}

Available upon request.
