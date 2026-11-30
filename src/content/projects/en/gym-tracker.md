---
title: "GymTracker"
summary: "Mobile app to log workouts, with sync and per-exercise progress tracking."
stack: ["Flutter", "Dart", "Laravel", "PostgreSQL", "Sanctum"]
roles:
  frontend: "Native Flutter mobile app with offline-first local storage."
  backend: "Laravel API with Sanctum authentication and sync."
  database: "PostgreSQL model for users, exercises and sets."
status: "en-desarrollo"
order: 1
---

## The problem

Placeholder text: this is where you explain why you built the app.

## How it works

A dashboard with one card per exercise. Tapping a card logs sets, reps and weight, and calculates the volume and the estimated 1RM.

## Calculating the 1RM

I use the Epley formula:

```ts
const oneRepMax = weight * (1 + reps / 30);
```
