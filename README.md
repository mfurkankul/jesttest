# TrendyShop — E-Commerce Order Engine (Jest Demo)

> **Course:** Yazılım Kalitesi Güvencesi ve Test
> **Group 7 — Presentation Date:** 18 May 2026, 16:00
> **Tool:** Jest (JavaScript Testing Framework)

## Group Members

| Student ID    | Name                    | Module                                    |
|---------------|-------------------------|-------------------------------------------|
| 20220203045   | Muzaffer Furkan Kul     | Payment / Shipping / Order + Integration  |
| 20210203017   | Kerem Özalay            | Cart & Inventory                          |
| 20210203028   | Atakan Ergitürk         | Discount Engine                           |

## Project Overview

A modular e-commerce backend that simulates a real online store:
shopping cart, inventory management, coupon-based discounting,
payment processing (with mocked third-party gateway), shipping cost
calculation (mocked external API), and end-to-end order orchestration.

The codebase is the **System Under Test**. The presentation focuses on
how Jest is used to verify every layer of this system.

## Project Structure

```
src/
├── cart/           Kerem's module — Cart & Inventory
├── discount/       Atakan's module — Discount Engine & Coupons
├── payment/        Furkan's module — Payment, Shipping, Order Service
└── integration.test.js — End-to-end flow
ui/                  Bonus visual demo (open with: npm run ui)
sunum/               Presentation materials (Turkish)
```

## Setup

```bash
npm install
```

## Running the Tests

```bash
npm test                  # run all tests
npm run test:coverage     # generate coverage report
npm run test:watch        # watch mode (re-runs on save)
npm run test:cart         # only cart module
npm run test:discount     # only discount module
npm run test:payment      # only payment module
npm run test:integration  # only end-to-end test
```

## Bonus UI Demo

```bash
npm run ui
```

Opens `http://localhost:8080` — a single-page demo using the same
modules tested by Jest.

## What This Demo Shows About Jest

| Module       | Featured Jest Capabilities                                                  |
|--------------|------------------------------------------------------------------------------|
| Cart         | `describe`/`test`, basic matchers, `beforeEach`, `toThrow`, `test.each`     |
| Discount     | `test.each` tables, **snapshot testing**, `describe.each`, edge cases       |
| Payment      | `jest.mock`, `mockResolvedValue`, `mockRejectedValue`, **fake timers**, spies |
| Integration  | Combines all of the above into one end-to-end flow                           |

## Coverage Target

`> 90%` lines across `src/**/*.js`. Run `npm run test:coverage`
to see the report in your terminal and at `coverage/lcov-report/index.html`.
