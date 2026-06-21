# Abhinav Sriharsha Anumanchi

San Jose, CA | +1 (408) 334 6962 | abhinavsriharshaa@gmail.com | F-1 OPT (authorized ~2029)
[linkedin.com/in/abhinav-sriharsha](https://www.linkedin.com/in/abhinav-sriharsha/) | [github.com/Abhinav-Sriharsha](https://github.com/Abhinav-Sriharsha)

---

## Summary

Founding Software Engineer at Altrion.ai building production fintech systems from the ground up — Plaid OAuth integration, async FastAPI backends, and real-time portfolio analytics. MS in Software Engineering, SJSU (Dec 2025). Strong across Python/FastAPI backend, Java/Spring Boot enterprise systems, and AI/ML pipelines (RAG, LLM fine-tuning, multi-agent).

---

## Education

**San Jose State University** — San Jose, California
*Master of Science in Software Engineering* | Jan 2024 – Dec 2025
Coursework: Data Mining, Enterprise Software Platforms, System Software, Web UI Design, SW Systems Engineering, Enterprise Distributed Systems, SW Quality Assurance & Testing

---

<!-- SKILLS_BLOCK_START -->

## Technical Skills

**Languages:** Python, Java, JavaScript (ES6+), TypeScript, SQL

**Backend & APIs:** FastAPI, Flask, Spring Boot, Node.js, Express.js, REST APIs, GraphQL, Kafka, Microservices

**Frontend:** React.js, TypeScript, Next.js

**AI/ML:** LangChain, LangGraph, RAG Pipelines, LLM Fine-Tuning (LoRA, Mistral-7B), Agentic Tool-Calling, pgVector, ChromaDB

**Cloud & DevOps:** AWS (EC2, S3, ECS, Lambda), Docker, Kubernetes, Jenkins, CI/CD, Apache Airflow, PySpark

**Databases:** PostgreSQL, MySQL, MongoDB, Redis, Supabase, BigQuery

**Tools:** Plaid API, Git, Postman, Elasticsearch

**Certifications:**
- Microsoft Azure AI Essentials Professional Certificate – Microsoft & LinkedIn (Feb 2026)
- Docker Foundations Professional Certificate – LinkedIn Learning & Docker (Feb 2026)

<!-- SKILLS_BLOCK_END -->

---

<!-- EXPERIENCE_BLOCK_START -->

## Experience

### Founding Software Engineer | Altrion.ai
*Feb 2026 – Present | San Jose, CA*
**Stack:** Python, FastAPI, PostgreSQL, React.js, TypeScript, Plaid API, Redis, Docker, AWS ECS

- Implemented Plaid OAuth 2.0 integration using ES256/JWKS token validation, connecting accounts, transactions, investments, and liabilities endpoints; designed a normalized PostgreSQL schema to unify structurally incompatible asset types into a single queryable portfolio layer serving 150+ beta users.
- Built a FastAPI async backend with Pydantic validation and structured error handling, wiring all endpoints to a React.js/TypeScript frontend; introduced Redis session caching and Plaid response memoization, cutting initial portfolio load latency from ~3s to under 480ms.
- Implemented asyncio worker pools with backpressure control for concurrent Plaid sync jobs, processing up to 40 parallel account refreshes without blocking the request thread, improving throughput by 3.5x under peak load.
- Containerized the full stack with Docker and deployed on AWS ECS with auto-scaling policies, enabling consistent multi-environment deployments and reducing infrastructure provisioning time by 70%.

### Software Engineer | Aviac Technologies
*Jan 2023 – Dec 2023 | Hyderabad, India*
**Stack:** Java, Spring Boot, Kafka, Kubernetes, Jenkins, PostgreSQL, MySQL

- Designed production-grade RESTful APIs in Java Spring Boot for high-volume enterprise SaaS workflows, applying HikariCP connection pooling, payload compression, and response caching to reduce API p95 latency from 1.8s to 620ms.
- Implemented Apache Kafka event-driven architecture across 6 microservices, decoupling producers and consumers to support fault-tolerant ordered message delivery at 8,000 events/min without blocking synchronous workflows.
- Optimized JPQL queries, composite indexes, and stored procedures across PostgreSQL and MySQL, resolving N+1 patterns and reducing data retrieval time for report-generation endpoints by 40%.
- Managed Docker and Kubernetes deployments with Jenkins CI/CD pipelines; maintained 85%+ unit and integration test coverage and enforced quality gates through structured code review cycles.
- Implemented distributed tracing and structured JSON logging across microservices using Sleuth and Logstash, enabling end-to-end request visibility and cutting mean time to resolution by 35%.

### Software Engineer Intern | Top Spot Communication
*June 2022 – Dec 2022 | Hyderabad, India*
**Stack:** Node.js, Express.js, PostgreSQL, AWS EC2

- Built Node.js/Express REST APIs on AWS EC2 with load balancing to process 500+ daily print orders, applying query optimization and connection pooling to achieve 30% latency reduction and 99.5% uptime across 2,000+ daily active users.
- Automated print order processing workflows using Python and JavaScript scripts, eliminating repetitive data entry for operations staff and reducing manual intervention by 60% with 45% fewer data entry errors.

<!-- EXPERIENCE_BLOCK_END -->

---

<!-- PROJECTS_BLOCK_START -->

## Projects

### Lupi — Real-Time Voice AI Agent
**Tech:** Python, FastAPI, LiveKit, Deepgram, Groq, Kokoro TTS, Supabase

- Built a 6-state FSM voice orchestration engine using FastAPI and LiveKit WebRTC, coordinating real-time audio streaming, ASR (Deepgram), and LLM inference (Groq 8B/70B) in parallel to achieve 455ms average time-to-first-audio under concurrent load.
- Implemented parallel dual-LLM routing — lightweight 8B model for fast intent classification, 70B model for response generation — reducing average inference latency by 38% versus serial processing.
- Deployed on Supabase with Kokoro TTS output streaming, sustaining sub-500ms TTFA for 95th percentile calls across simulated 50-user load tests.

### Text-to-SQL Intelligent Query System
**Tech:** Python, LangChain, LangGraph, Mistral-7B, LoRA, BigQuery, PostgreSQL, Flask, Docker

- Fine-tuned Mistral-7B with LoRA on domain SQL datasets, building a structured prompt library with reusable templates and scoring metrics to achieve 80% exact-match accuracy and reduce NL-to-SQL conversion time by 92%.
- Built a multi-agent orchestration layer with LangGraph ReAct-pattern agents and chain-of-thought schema reasoning, cutting query mismatches by 60% and improving execution performance by 40%.
- Deployed on Docker with BigQuery and PostgreSQL backends behind a Flask API with rate limiting and auth, achieving sub-3s response times and 99.5% uptime across 30-day production run.

### LearnEazy — Production RAG Platform
**Tech:** Python, Flask, LangChain, pgVector, PostgreSQL, Next.js, TypeScript, Docker, Kubernetes, AWS

- Built end-to-end RAG pipeline using LangChain agents and PyMuPDF to ingest 500+ page documents with agentic tool-calling and engineered prompt templates, achieving 92% factual accuracy and reducing LLM hallucination by 30%.
- Optimized PostgreSQL with pgVector semantic search and strategic indexing, improving NLP retrieval by 4x and sustaining 200+ concurrent users with sub-second response times.
- Containerized on AWS with Docker/Kubernetes and automated CI/CD pipelines, cutting deployment time by 60% across distributed services.

### Video Processing Pipeline
**Tech:** PySpark, Apache Airflow, AWS S3, Python

- Built a 547GB video data processing pipeline on PySpark with multi-stage DAGs orchestrated via Apache Airflow, processing 12,000+ video files with parallel task execution and automatic retry on transient S3 failures.
- Implemented partitioned writes to AWS S3 with dynamic partition pruning, reducing downstream query scan costs by 55% and improving pipeline throughput by 2.8x versus sequential processing.

<!-- PROJECTS_BLOCK_END -->
