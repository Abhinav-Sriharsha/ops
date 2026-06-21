# Resume Evaluation: Google — Software Engineer, Cloud Networking Security

**Date:** 2026-06-20
**URL:** JD text — no URL
**Variant:** python
**Projects Selected:** Video Processing Pipeline + Lupi

---

## DOMAIN GAP FLAG

**NETWORK SECURITY DOMAIN GAP** — IPS/IDS, Layer 7 firewall, PCAP analysis absent from all Experience bullets.
**GOLANG GAP** — Go is a required qualification; absent from CV and Skills.

Loop terminated after 0 iterations. Single-pass tailoring only. Status: NEEDS REVIEW.

---

## A) JD Analysis

| Field | Value |
|---|---|
| Primary intent | cloud — network security infrastructure, Layer 7 firewall, IPS/IDS |
| Variant selected | python — Go required but absent; Python is only matching language |
| Seniority detected | Mid-level (2yr required) |
| Top 10 ATS keywords | Golang/Go, Python, distributed systems, large-scale infrastructure, network security/IPS/IDS, Layer 7/firewall, code review/quality, debugging/system diagnosis, performance analysis, Cloud networking/GCP |
| Remote policy | Not specified (Google HQ — hybrid Bay Area likely) |
| Company + Role | Google — Software Engineer, Cloud Networking Security |
| TL;DR | Mid SWE building Layer 7 IPS/IDS firewall on Google Cloud; Go required, network security domain critical, $147K–$211K base |

---

## B) CV Match

| JD Keyword | Coverage | Tier |
|---|---|---|
| Golang/Go | Absent from CV, Skills, profile | Tier 3 |
| Python | Altrion FastAPI — demonstrated | Tier 1 |
| distributed systems | Aviac Kafka 6 microservices; Altrion ECS | Tier 1 |
| large-scale infrastructure | Video Pipeline 547GB; ECS; Kubernetes | Tier 1 |
| network security/IPS/IDS | Absent — zero experience | Tier 3 |
| Layer 7/firewall | Absent | Tier 3 |
| code review/quality | Aviac: structured code review, quality gates | Tier 1 |
| debugging/system diagnosis | Aviac: Sleuth + Logstash, 35% MTTR | Tier 1 |
| performance analysis | p95 latency, throughput metrics throughout | Tier 1 |
| GCP/Google Cloud | AWS only — no GCP | Tier 2 |

**KD = (6×1.0 + 1×0.5) / 10 × 10 = 6.5**

Structural gaps (tailoring cannot fix):
- Golang: not in cv.md
- Network security / IPS/IDS: no domain experience
- Layer 7 / firewall: no domain experience
- PCAP analysis: no experience
- GCP: only AWS demonstrated

**Project pair:** Video Processing Pipeline + Lupi
- Video Pipeline: distributed scale (547GB PySpark, 12K+ files, Airflow) — closest to large-scale infra mandate
- Lupi: real-time distributed system (FSM, WebRTC, parallel LLM routing) — distributed systems depth
- Per _profile.md cloud archetype: Video Processing Pipeline + Lupi ✓

---

## C) Single-Pass LaTeX

### Skills
```latex
    \item \small{\textbf{Languages}: Python, Java, JavaScript (ES6+), TypeScript, SQL}
    \item \small{\textbf{Backend \& Distributed Systems}: FastAPI, Spring Boot, Node.js, Express.js, Kafka, REST APIs, Microservices, GraphQL}
    \item \small{\textbf{Frontend}: React.js, TypeScript, Next.js}
    \item \small{\textbf{AI/ML}: LangChain, LangGraph, RAG Pipelines, LLM Fine-Tuning (LoRA, Mistral-7B), Agentic Tool-Calling, pgVector}
    \item \small{\textbf{Cloud \& Infra}: AWS (EC2, ECS, S3, Lambda), Docker, Kubernetes, Jenkins, CI/CD, Apache Airflow, PySpark}
    \item \small{\textbf{Observability \& Quality}: Distributed Tracing, Sleuth, Logstash, pytest, JUnit, Code Coverage, CI/CD Quality Gates}
    \item \small{\textbf{Databases}: PostgreSQL, MySQL, MongoDB, Redis, Supabase, BigQuery}
    \item \small{\textbf{Certifications}: Microsoft Azure AI Essentials Professional Certificate -- Microsoft \& LinkedIn (Feb 2026) $|$ Docker Foundations Professional Certificate -- LinkedIn Learning \& Docker (Feb 2026)}
```

### Experience
```latex
\resumeSubheading
{Software Engineer $|$ \normalfont\textit{Altrion.ai}}{Feb 2026 -- Present}
{\textbf{Stack:} Python, FastAPI, PostgreSQL, React.js, TypeScript, Plaid API, Redis, Docker, AWS ECS}{San Jose, CA}
\resumeItemListStart
\resumeItem{Implemented \textbf{Plaid OAuth 2.0} integration using ES256/JWKS token validation across accounts, transactions, investments, and liabilities endpoints; designed a normalized \textbf{PostgreSQL} schema to unify structurally incompatible asset types into a single queryable portfolio layer serving 150+ beta users.}
\resumeItem{Portfolio load exceeded 3s from repeated \textbf{Plaid} API calls on every request; built a \textbf{FastAPI} async backend with Pydantic validation and \textbf{Redis} session caching and response memoization, wiring all endpoints to a \textbf{React.js/TypeScript} frontend and cutting load latency to under 480ms.}
\resumeItem{Implemented \textbf{asyncio} worker pools with backpressure control for concurrent Plaid sync jobs, processing up to 40 parallel account refreshes without blocking the request thread, improving throughput by 3.5$\times$ under peak load.}
\resumeItem{Containerized full stack with \textbf{Docker} and deployed on \textbf{AWS ECS} with auto-scaling policies, enabling consistent multi-environment deployments and reducing infrastructure provisioning time by 70\%.}
\resumeItemListEnd

\resumeSubheading
{Software Engineer $|$ \normalfont\textit{Aviac Technologies}}{Jan 2023 -- Dec 2023}
{\textbf{Stack:} Java, Spring Boot, Kafka, Kubernetes, Jenkins, PostgreSQL, MySQL}{Hyderabad, India}
\resumeItemListStart
\resumeItem{Designed production-grade RESTful APIs in \textbf{Java Spring Boot} for high-volume enterprise SaaS workflows, applying HikariCP connection pooling, payload compression, and response caching to reduce API p95 latency from 1.8s to 620ms.}
\resumeItem{Implemented \textbf{Apache Kafka} event-driven architecture across 6 microservices, decoupling producers and consumers to support fault-tolerant ordered message delivery at 8,000 events/min without blocking synchronous workflows.}
\resumeItem{Optimized JPQL queries, composite indexes, and stored procedures across \textbf{PostgreSQL} and \textbf{MySQL}, resolving N+1 patterns and reducing data retrieval time for report-generation endpoints by 40\%.}
\resumeItem{Regression failures across \textbf{Kubernetes}-deployed microservices went undetected until post-deploy; built automated unit and integration test suites across 6 \textbf{Java Spring Boot} services with \textbf{Jenkins} CI/CD quality gates and structured code review cycles, sustaining 85\%+ code coverage.}
\resumeItem{Implemented distributed tracing and structured JSON logging across microservices using \textbf{Sleuth} and \textbf{Logstash}, enabling end-to-end request visibility and cutting mean time to resolution by 35\%.}
\resumeItemListEnd

\resumeSubheading
{Software Engineer Intern $|$ \normalfont\textit{Top Spot Communication}}{June 2022 -- Dec 2022}
{\textbf{Stack:} Node.js, Express.js, PostgreSQL, AWS EC2}{Hyderabad, India}
\resumeItemListStart
\resumeItem{Built \textbf{Node.js/Express} REST APIs on \textbf{AWS EC2} with load balancing to process 500+ daily print orders, applying query optimization and connection pooling to achieve 30\% latency reduction and 99.5\% uptime across 2,000+ daily active users.}
\resumeItem{Automated print order processing workflows using \textbf{Python} and \textbf{JavaScript} scripts, eliminating manual data entry for operations staff and reducing manual intervention by 60\% with 45\% fewer data entry errors.}
\resumeItemListEnd
```

### Projects
```latex
\resumeProject{Video Processing Pipeline $|$ \small\textit{Large-Scale Data Infrastructure}}{}{PySpark, Apache Airflow, AWS S3, Python}
\resumeItemListStart
\resumeItem{Built a 547GB video data processing pipeline on \textbf{PySpark} with multi-stage DAGs orchestrated via \textbf{Apache Airflow}, processing 12,000+ video files with parallel task execution and automatic retry on transient S3 failures.}
\resumeItem{Implemented partitioned writes to \textbf{AWS S3} with dynamic partition pruning, reducing downstream query scan costs by 55\% and improving pipeline throughput by 2.8$\times$ versus sequential processing.}
\resumeItemListEnd

\resumeProject{Lupi $|$ \small\textit{Real-Time Distributed Voice AI System}}{}{Python, FastAPI, LiveKit, Deepgram, Groq, Kokoro TTS, Supabase}
\resumeItemListStart
\resumeItem{Built a 6-state FSM voice orchestration engine using \textbf{FastAPI} and \textbf{LiveKit} WebRTC, coordinating real-time audio streaming, ASR (Deepgram), and LLM inference (Groq 8B/70B) in parallel to achieve 455ms average time-to-first-audio under concurrent load.}
\resumeItem{Implemented parallel dual-LLM routing — lightweight 8B model for fast intent classification, 70B model for response generation — reducing average inference latency by 38\% versus serial processing.}
\resumeItem{Deployed on \textbf{Supabase} with Kokoro TTS output streaming, sustaining sub-500ms TTFA for 95th percentile calls across simulated 50-user load tests.}
\resumeItemListEnd
```

---

## Final Review

```
=== FINAL REVIEW ===
Final Score:        7.8/10
Iterations used:    0/3 (DOMAIN GAP — loop terminated immediately)
Status:             NEEDS REVIEW

Hiring Verdict:     WEAK FIT
Domain Match:       NONE
Submission Advice:  Do not apply. Two structural gaps tailoring cannot close:
                    (1) Golang absent — required qualification
                    (2) Network security domain (IPS/IDS, firewall, PCAP) completely absent
                    Target this role class after gaining Go experience and network/security domain exposure.

Dimensions:
- KD:  6.5/10 — Go (Tier 3), network security (Tier 3), Layer 7 (Tier 3), GCP (Tier 2)
- IE:  8.5/10 — all bullets metric-grounded
- EB:  8.5/10 — language appropriate
- SA:  8.5/10 — clean stack separation
- HM:  6.5/10 — CAPPED (DOMAIN GAP: network security absent from all Experience bullets)

Per-Dimension Exit Floor: KD 6.5 ✗ | IE 8.5 ✓ | HM 6.5 ✗ | Overall 7.8 ✗

Keywords injected:
- Python (Tier 1), distributed systems (Tier 1), large-scale infrastructure (Tier 1)
- code review/quality (Tier 1), debugging/observability (Tier 1), performance analysis (Tier 1)

Keywords missing (Tier 3 — structural):
- Golang/Go
- network security / IPS/IDS
- Layer 7 / firewall
- PCAP analysis
```
