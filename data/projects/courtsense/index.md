---
title: "Bench-Bosses 3x3 Basketball Video Analytics v2.0.0"
role: "Build & release"
outcome: "Shipped v2.0.0 with RF-DETR + SAM 2 + ByteTrack tracking, 2D-to-3D court homography, OCR clock sync, and a Next.js coaching UI."
featured: true
order: 5
description: "Automated 3x3 basketball analysis system for Canada Basketball — RF-DETR and SAM 2 detection with ByteTrack identity, turning broadcast footage into professional coaching insight."
tags: ["YOLO", "SAM2", "court homography", "Next.js", "React"]
date: "2024-05-01"
coverImage: "/courtsense.png"
---

## Overview

CourtSense is an automated **3x3 basketball analysis system**, developed as a capstone sponsored by **Canada Basketball**. It turns broadcast footage into professional coaching insight using state-of-the-art computer vision — detecting players, the ball, and game events, then deriving the metrics coaches actually use: shooting efficiency, pace, and spacing.

## System

- **Detection & Tracking**: High-precision object detection and segmentation with **RF-DETR** and **SAM 2**, with **ByteTrack** and custom Vision-Language Models maintaining robust player identity across broadcast footage.
- **Spatial Pipeline**: A data-processing layer converts **2D video coordinates to 3D court positions** via homography, and synchronizes game events with millisecond-precision **OCR clock reading**.
- **Coaching Insight**: Derives shooting efficiency, pace factors, and spacing / defensive-rotation analysis tailored to 3x3 play.
- **Platform**: A responsive, high-performance analysis interface built with **Next.js**, **Tailwind CSS**, and **Docker** — a split-screen "Momentum Metrics" view with secure **Google OAuth** authentication.

## Impact

CourtSense dramatically reduces the time required for video analysis, letting coaches focus on strategy and player development — and uncovers patterns the human eye misses.