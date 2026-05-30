# Unified Flow Platform (UFP)

A production-grade, enterprise data and AI platform monorepo. UFP unifies workflow orchestration, data pipelines, MLOps, and AI agents in a single, cohesive platform with a micro-frontend shell.

---

## Table of Contents

1. [Repository Structure](#repository-structure)
2. [Module Overview](#module-overview)
3. [Architecture](#architecture)
4. [System Design Diagrams](#system-design-diagrams)
5. [Tech Stack](#tech-stack)
6. [Quick Start](#quick-start)
7. [Build Guide](#build-guide)
8. [Configuration](#configuration)

---

## Repository Structure

```
UFP/
+-- README.md                        <- You are here
+-- pom.xml                          <- Root Maven BOM (all Java modules)
+-- package.json                     <- Node workspace root (Nx monorepo)
+-- nx.json                          <- Nx workspace config
+-- tsconfig.base.json               <- Shared TS paths (@ufp/*)
|
+-- common/
|   +-- libs/
|   |   +-- java-common/             <- Shared Java DTOs, security utils
|   |   +-- python-sdk/              <- Shared Python HTTP client and models
|   |   +-- python-adk/              <- Python Agent Development Kit
|   |   +-- ts-adk/                  <- TypeScript Agent Development Kit
|   |   +-- platform-models/         <- Angular shared TypeScript models
|   |   +-- ui-components/           <- Angular Material component library
|   |   +-- connector-sdk/           <- Connector plugin interface
|   +-- infra/
|       +-- docker-compose/          <- Local dev compose (all services)
|       +-- helm/ufp-platform/       <- Production Helm chart
|       +-- monitoring/              <- Prometheus / Grafana / Loki / Tempo
|       +-- gitops-repo/             <- ArgoCD/Flux app manifests
|
+-- modules/
    +-- platform/                    <- API gateway, IAM, workspace
    |   +-- backend/
    |   |   +-- api-gateway-service/ (Java :8080)
    |   |   +-- iam-rbac-service/    (Java :8081)
    |   |   +-- workspace-service/   (Java :8082)
    |   +-- frontend/
    |       +-- shell-mfe/           (Angular :4200)
    |       +-- workspace-mfe/       (Angular :4201)
    |
    +-- workflow/                    <- DAG authoring and execution
    |   +-- backend/
    |   |   +-- definition-service/      (Java :8090)
    |   |   +-- workflow-engine-service/ (Java :8091)
    |   |   +-- task-engine-service/     (Java :8092)
    |   |   +-- state-service/           (Java :8093)
    |   |   +-- scheduler-service/       (Java :8094)
    |   |   +-- event-router-service/    (Java :8095)
    |   |   +-- task-runner/             (Go   :8200)
    |   +-- frontend/
    |       +-- designer-mfe/        (Angular :4202)
    |       +-- execution-mfe/       (Angular :4203)
    |
    +-- pipeline/                    <- Streaming, batch, Spark, notebooks
    |   +-- backend/
    |   |   +-- streaming-pipeline-service/ (Java   :8100)
    |   |   +-- batch-task-service/         (Java   :8101)
    |   |   +-- spark-profile-service/      (Java   :8102)
    |   |   +-- notebook-manager-service/   (Java   :8103)
    |   |   +-- pyspark-runtime-service/    (Python :8500)
    |   |   +-- kernel-manager-service/     (Python :8501)
    |   |   +-- sql-runner/                 (Python :8540)
    |   +-- frontend/
    |       +-- streaming-mfe/       (Angular :4240)
    |       +-- spark-mfe/           (Angular :4241)
    |       +-- notebook-mfe/        (Angular :4242)
    |
    +-- connectors/                  <- Data connectors and webhooks
    |   +-- backend/
    |   |   +-- connector-service/   (Java :8110)
    |   |   +-- webhook-relay/       (Go   :8201)
    |   +-- frontend/
    |       +-- connector-mfe/       (Angular :4210)
    |
    +-- mlops/                       <- ML lifecycle management
    |   +-- backend/
    |   |   +-- experiment-service/            (Python :8510)
    |   |   +-- feature-store-service/         (Python :8511)
    |   |   +-- model-monitoring-service/      (Python :8512)
    |   |   +-- realtime-inference-gateway/    (Python :8513)
    |   |   +-- training-orchestrator-service/ (Java   :8120)
    |   |   +-- model-registry-service/        (Java   :8121)
    |   |   +-- batch-inference-service/       (Java   :8122)
    |   +-- frontend/
    |       +-- mlops-mfe/           (Angular :4250)
    |
    +-- agents/                      <- AI agent platform
    |   +-- backend/
    |   |   +-- llm-provider/        (Python :8520)
    |   |   +-- vector-store/        (Python :8521)
    |   |   +-- agent-memory/        (Python :8522)
    |   |   +-- rag/                 (Python :8523)
    |   |   +-- prompt-manager/      (Python :8524)
    |   |   +-- tool-execution/      (Python :8525)
    |   |   +-- mcp-gateway/         (Python :8526)
    |   |   +-- agent-builder/       (Python :8527)
    |   |   +-- agent-graph/         (Python :8528)
    |   |   +-- agent-runtime/       (Python :8529)
    |   |   +-- guardrail/           (Python :8530)
    |   |   +-- agent-evaluation/    (Python :8531)
    |   |   +-- agent-observability/ (Python :8532)
    |   |   +-- agent-deployment/    (Python :8533)
    |   +-- frontend/
    |       +-- llm-config-mfe/      (Angular :4280)
    |       +-- agent-builder-mfe/   (Angular :4281)
    |       +-- prompt-manager-mfe/  (Angular :4282)
    |       +-- rag-mfe/             (Angular :4283)
    |       +-- tool-center-mfe/     (Angular :4284)
    |       +-- agent-ops-mfe/       (Angular :4285)
    |
    +-- governance/                  <- Data governance and audit
    |   +-- backend/
    |   |   +-- governance-service/  (Java :8130)
    |   |   +-- audit-service/       (Java :8131)
    |   |   +-- human-task-service/  (Java :8132)
    |   +-- frontend/
    |       +-- governance-mfe/      (Angular :4230)
    |       +-- human-task-mfe/      (Angular :4231)
    |
    +-- deployment/                  <- Service deployment automation
    |   +-- backend/
    |   |   +-- deployment-service/  (Java :8140)
    |   +-- frontend/
    |       +-- deployment-mfe/      (Angular :4220)
    |
    +-- gitops/                      <- GitOps config sync
    |   +-- backend/
    |       +-- gitops-service/      (Java :8150)
    |
    +-- observability/               <- Platform dashboards
    |   +-- frontend/
    |       +-- observability-mfe/   (Angular :4260)
    |
    +-- catalog/                     <- Data catalog
    |   +-- frontend/
    |       +-- catalog-mfe/         (Angular :4271)
    |
    +-- admin/                       <- Admin panel
        +-- frontend/
            +-- admin-mfe/           (Angular :4270)
```

---

## Module Overview

| Module | Backend Services | Frontend MFEs | Purpose |
|--------|-----------------|---------------|---------|
| **platform** | 3 Java | 2 Angular | Gateway, IAM, workspace |
| **workflow** | 6 Java + 1 Go | 2 Angular | DAG authoring and execution |
| **pipeline** | 4 Java + 3 Python | 3 Angular | Streaming, batch, Spark, SQL |
| **connectors** | 1 Java + 1 Go | 1 Angular | Data connectors and webhooks |
| **mlops** | 3 Java + 4 Python | 1 Angular | ML lifecycle |
| **agents** | 14 Python | 6 Angular | AI agent platform |
| **governance** | 3 Java | 2 Angular | Governance, audit, HITL |
| **deployment** | 1 Java | 1 Angular | Deployment automation |
| **gitops** | 1 Java | - | GitOps sync |
| **observability** | - | 1 Angular | Monitoring dashboard |
| **catalog** | - | 1 Angular | Data catalog |
| **admin** | - | 1 Angular | Platform admin |
| **Totals** | **22 Java + 21 Python + 2 Go** | **21 Angular MFEs** | |

---

## Architecture

### High-Level Architecture

```
+-------------------------------------------------------------------+
|                        Browser / Client                            |
+-------------------------------+-----------------------------------+
                                | HTTPS
+-------------------------------v-----------------------------------+
|                     Nginx Ingress Controller                       |
|  /api/* -> api-gateway-service:8080                                |
|  /*     -> shell-mfe:80 (Module Federation host)                   |
+----------+--------------------------------------------+-----------+
           | REST/JWT                                    | Load MFE remotes
+----------v-----------------+              +------------v-----------+
|  api-gateway-service       |              |   shell-mfe (host)     |
|  JWT verify | rate limit   |              |   Module Federation    |
|  route proxy| logging      |              |   lazy-loads remotes   |
+--+---------+---------------+              +------------------------+
   |
   +-> iam-rbac-service:8081        (Auth / RBAC)
   +-> workspace-service:8082       (Workspaces)
   +-> definition-service:8090      (Workflow schema)
   +-> workflow-engine-service:8091 (DAG orchestration)
   +-> task-engine-service:8092     (Task execution)
   +-> streaming-pipeline-service:8100
   +-> connector-service:8110
   +-> llm-provider:8520            (Unified LLM API)
   +-> agent-runtime:8529           (ReAct agent)
   +-> rag:8523                     (RAG pipeline)
   +-> ... (all other services)

+-------------------------------------------------------------------+
|                        Infrastructure Layer                        |
|  PostgreSQL  |  Redis  |  Kafka  |  MinIO  |  OpenSearch          |
+-------------------------------------------------------------------+

+-------------------------------------------------------------------+
|                        Observability Stack                         |
|  Prometheus -> Grafana    Loki (logs)    Tempo (traces)            |
+-------------------------------------------------------------------+
```

### Agent Platform Architecture

```
User Request
     |
     v
agent-runtime:8529  <---- agent-builder:8527 (agent definition)
     |   ReAct Loop
     |   +----------------------------------------------+
     |   |  Thought -> Tool Call -> Observation (x20)  |
     |   +----------------------------------------------+
     |
     +-> llm-provider:8520     (LLM API unified gateway)
     |       +-- OpenAI GPT-4o
     |       +-- Anthropic Claude
     |       +-- Google Vertex
     |       +-- Local (Ollama)
     |
     +-> tool-execution:8525   (sandboxed tool runner)
     |       +-- mcp-gateway:8526 (MCP protocol tools)
     |
     +-> rag:8523              (retrieval-augmented generation)
     |       +-- vector-store:8521 (pgvector similarity search)
     |       +-- llm-provider (embeddings)
     |
     +-> agent-memory:8522     (short + long-term memory)
     |       +-- Redis (working memory)
     |       +-- PostgreSQL + vector-store (episodic/semantic)
     |
     +-> guardrail:8530        (safety filters -- input and output)

agent-graph:8528                <- alternative: directed-graph executor
     +-- START -> LLM -> TOOL -> CONDITION -> ROUTER -> HUMAN_INPUT -> END
     +-- Edge conditions evaluated against state dict
```

### Workflow Engine Architecture

```
definition-service:8090
  (DAG schema: nodes, edges, types)
          |  defines
          v
scheduler-service:8094
  (cron / event triggers)
          |  triggers
          v
workflow-engine-service:8091
  (DAG traversal, node dispatch)
          |
          +-- state-service:8093       (checkpoint state)
          +-- event-router-service:8095 (Kafka event fan-out)
          |
          v
task-engine-service:8092
  (task execution, retry, timeout)
          |
          v
task-runner:8200  (Go -- high-throughput dispatch)
```

### Data Pipeline Architecture

```
External Sources                   UFP Pipeline Module
     |
     v
connector-service:8110 -------> Kafka (ufp.raw.events)
webhook-relay:8201     -------> Kafka (ufp.webhooks)
     |
     +-> streaming-pipeline-service:8100
     |       Kafka Streams / Flink jobs
     |       -> Kafka (ufp.processed.*)
     |
     +-> batch-task-service:8101
     |       spark-profile-service:8102
     |       pyspark-runtime-service:8500
     |       -> MinIO (parquet/delta output)
     |
     +-> notebook-manager-service:8103
     |       kernel-manager-service:8501
     |       -> Interactive Jupyter sessions
     |
     +-> sql-runner:8540
             -> Ad-hoc SQL queries for EDA
             -> connector-service data sources
```

### MLOps Architecture

```
Data Scientists / ML Engineers
          |
          v
  experiment-service:8510    <- track params, metrics, artifacts
          |
          v
  training-orchestrator-service:8120
          |
          +-- feature-store-service:8511 (feature retrieval)
          +-- MinIO (dataset storage)
          +-- Kafka (training events)
          |
          v
  model-registry-service:8121 (versioned model artifacts)
          |
          +-> batch-inference-service:8122
          |       (scheduled scoring jobs)
          |
          +-> realtime-inference-gateway:8513
                  (low-latency serving)
                  |
                  +-> model-monitoring-service:8512
                          (drift detection, performance alerts)
```

### Kubernetes Deployment View

```
Namespace: ufp
+----------------------------------------------------------------+
|                                                                |
|  Ingress (Nginx)                                               |
|    /api/* -> api-gateway-service (ClusterIP :8080)             |
|    /*     -> shell-mfe (ClusterIP :80)                         |
|                                                                |
|  Deployments (HPA min=2 max=10):                               |
|   api-gateway    iam-rbac    workspace                         |
|   workflow-engine  task-engine  definition                     |
|   llm-provider   agent-runtime  rag                            |
|   (+ 35 more services)                                         |
|                                                                |
|  StatefulSets:                                                 |
|   postgres  redis  kafka  zookeeper  minio  opensearch         |
|                                                                |
|  PodDisruptionBudgets (minAvailable=1):                        |
|   api-gateway  iam-rbac  workflow-engine  (10 services)        |
|                                                                |
|  NetworkPolicies:                                              |
|   default-deny-ingress | allow-intra-platform                  |
|   allow-prometheus-scrape                                      |
|                                                                |
|  ServiceMonitors -> Prometheus Operator -> Grafana             |
+----------------------------------------------------------------+
```

### Module Federation -- Frontend Architecture

```
shell-mfe (host) :4200
  +-- loads workspace-mfe     (remote :4201)
  +-- loads designer-mfe      (remote :4202)
  +-- loads execution-mfe     (remote :4203)
  +-- loads agent-builder-mfe (remote :4281)
  +-- loads rag-mfe           (remote :4283)
  +-- ... (21 MFEs total, lazy loaded on route navigation)

Shared singletons (singleton: true in webpack config):
  @angular/core, @angular/router, @angular/material
  @ufp/ui-components, @ufp/platform-models
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Java services** | Java 21, Spring Boot 3.4, Spring Cloud Gateway, Spring Security, Flyway, MapStruct, Lombok |
| **Python services** | Python 3.12, FastAPI, Uvicorn, httpx, pydantic |
| **Go services** | Go 1.22, net/http, confluent-kafka-go |
| **Frontend** | Angular 17, Webpack Module Federation, Angular Material, RxJS |
| **Shared libs** | python-adk, ts-adk (ReAct agent SDKs) |
| **Database** | PostgreSQL 16 + pgvector |
| **Messaging** | Apache Kafka 3.7 |
| **Cache** | Redis 7 |
| **Object store** | MinIO (S3-compatible) |
| **Search** | OpenSearch 2 |
| **Observability** | Prometheus, Grafana, Loki, Tempo |
| **Container** | Docker, Kubernetes (Helm 3) |
| **GitOps** | ArgoCD / Flux |
| **CI/CD** | GitHub Actions |

---

## Quick Start

### Prerequisites

- Docker Desktop 4.x+
- Java 21 (Temurin)
- Node.js 20 LTS
- Python 3.12
- Go 1.22
- Maven 3.9+

### 1 -- Start infrastructure

```bash
cd common/infra/docker-compose
cp .env .env.local   # edit secrets
docker compose up -d postgres redis kafka zookeeper minio opensearch
```

### 2 -- Start a module (example: platform)

```bash
# Backend
cd modules/platform/backend/iam-rbac-service
mvn spring-boot:run -Dspring-boot.run.profiles=local &

cd modules/platform/backend/workspace-service
mvn spring-boot:run -Dspring-boot.run.profiles=local &

cd modules/platform/backend/api-gateway-service
mvn spring-boot:run -Dspring-boot.run.profiles=local

# Frontend (from repo root)
npx nx serve shell-mfe &
npx nx serve workspace-mfe
```

Open http://localhost:4200

### 3 -- Start everything with Docker Compose

```bash
cd common/infra/docker-compose
docker compose up -d
```

All services, MFEs, and infra start. Shell accessible at http://localhost:4200

---

## Build Guide

### Build all Java services (from repo root)

```bash
mvn -B clean package -DskipTests
```

### Build a single Java service

```bash
cd modules/workflow/backend/workflow-engine-service
mvn clean package
```

### Build all Angular MFEs (Nx)

```bash
npm install
npx nx run-many --target=build --all --configuration=production
```

### Build a single MFE

```bash
npx nx build agent-builder-mfe --configuration=production
```

### Run TypeScript ADK tests

```bash
cd common/libs/ts-adk
npm install && npm test
```

### Run Python service tests

```bash
cd modules/agents/backend/agent-runtime
pip install -r requirements.txt
pytest
```

### Helm deploy (Kubernetes)

```bash
helm upgrade --install ufp common/infra/helm/ufp-platform \
  --namespace ufp --create-namespace \
  --set global.registry=ghcr.io/your-org \
  --set global.tag=latest \
  -f common/infra/helm/ufp-platform/values.yaml
```

---

## Configuration

### Key environment variables (all services)

| Variable | Description |
|----------|-------------|
| `JWT_SECRET` | HS256 JWT signing key (shared across platform) |
| `SPRING_DATASOURCE_URL` | PostgreSQL JDBC URL |
| `KAFKA_BOOTSTRAP_SERVERS` | Kafka broker addresses |
| `REDIS_HOST` / `REDIS_PASSWORD` | Redis connection |
| `MINIO_ENDPOINT` / `MINIO_ACCESS_KEY` | MinIO object storage |
| `LLM_PROVIDER_URL` | llm-provider service URL |
| `VECTOR_STORE_DSN` | PostgreSQL DSN for pgvector (vector-store service) |

See `common/infra/docker-compose/.env` for a full example.

### Port Reference

| Port range | Module |
|------------|--------|
| 8080-8082 | platform (gateway, iam, workspace) |
| 8090-8095 | workflow |
| 8100-8103 | pipeline (Java) |
| 8110 | connectors |
| 8120-8122 | mlops (Java) |
| 8130-8132 | governance |
| 8140, 8150 | deployment, gitops |
| 8200-8201 | Go services (task-runner, webhook-relay) |
| 8500-8501, 8510-8513 | pipeline + mlops (Python) |
| 8520-8533 | agents (Python) |
| 8540 | sql-runner |
| 4200-4285 | Angular MFEs |
