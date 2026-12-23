---
featured: false
title: "Packaging Data Management System"
description: "REST API and Next.js dashboard that consolidates packaging specifications from Excel spreadsheets into MySQL, tracks trial results, and visualizes cost-related metrics."
tags: ["Python", "REST API", "MySQL", "Next.js", "Data Visualization"]
date: "2023-04-01"
---

## Overview

A packaging data management system that puts specification data on a single, queryable foundation. Excel data sheets are extracted through a RESTful API into a MySQL database, replacing scattered spreadsheets with one source of truth for packaging information.

## System

- **REST API Extraction**: RESTful endpoints parse packaging information out of Excel data sheets and load it into **MySQL**, standardizing legacy specification data.
- **Trial Tracking**: Tooling to record and analyze packaging trial data as it moves from proposal to production.
- **Cost Dashboard**: A modern **Next.js** front-end with a dashboard that visualizes cost-related metrics, giving stakeholders a clear view of packaging spend and savings opportunities.

## Impact

Consolidating fragmented specification data into one database and dashboard turned manual spreadsheet reconciliation into a queryable, visual system.