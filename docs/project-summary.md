# JMeter Performance Testing Lab — Project Summary

## Project Overview

This project demonstrates an end-to-end performance-testing workflow using Apache JMeter, Docker, PowerShell, and GitHub Actions.

The tests run against a local Express API inside Docker, avoiding unauthorized load testing against public systems.

## Technology Stack

- Apache JMeter 5.6.3
- Eclipse Temurin Java 17
- Node.js and Express
- Docker and Docker Compose
- PowerShell
- Git and GitHub
- GitHub Actions

## API Under Test

Base URL:

```text
http://localhost:3000
```

Available endpoints:

- `GET /health`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/orders`
- `GET /api/simulate-delay`

## Implemented Test Scenarios

### Baseline Test

Evaluates application performance under minimal traffic.

| Metric | Result |
|---|---:|
| Virtual users | 1 |
| Total requests | 5 |
| Error rate | 0.00% |
| Average response time | 7.60 ms |
| 90th percentile | 30.00 ms |
| 95th percentile | 30.00 ms |
| Throughput | 116.28 requests/second |

### Load Test

Evaluates application performance under an expected workload.

| Metric | Result |
|---|---:|
| Virtual users | 10 |
| Total requests | 100 |
| Error rate | 0.00% |
| Average response time | 3.98 ms |
| 90th percentile | 4.90 ms |
| 95th percentile | 18.30 ms |
| Throughput | 7.34 requests/second |

### Stress Test

Evaluates application stability under traffic beyond normal operating levels.

| Metric | Result |
|---|---:|
| Virtual users | 50 |
| Total requests | 1,000 |
| Error rate | 0.00% |
| Average response time | 1.89 ms |
| 90th percentile | 3.00 ms |
| 95th percentile | 4.00 ms |
| Throughput | 102.67 requests/second |

### Spike Test

Evaluates application behavior during a sudden traffic increase.

| Metric | Result |
|---|---:|
| Virtual users | 100 |
| Total requests | 1,000 |
| Error rate | 0.00% |
| Average response time | 46.37 ms |
| 90th percentile | 81.00 ms |
| 95th percentile | 183.00 ms |
| Throughput | 902.53 requests/second |

### Endurance Test

Evaluates application stability during a sustained workload.

| Metric | Result |
|---|---:|
| Virtual users | 10 |
| Test duration | 300 seconds |
| Total requests | 5,760 |
| Error rate | 0.00% |
| Average response time | 2.50 ms |
| 90th percentile | 3.00 ms |
| 95th percentile | 4.00 ms |
| Throughput | 19.24 requests/second |

### Data-Driven Order Test

Uses CSV data to send parameterized order requests with different customers, products, and quantities.

| Metric | Result |
|---|---:|
| Virtual users | 1 |
| Total requests | 10 |
| Error rate | 0.00% |
| Average response time | 5.30 ms |
| 90th percentile | 21.20 ms |
| 95th percentile | 23.00 ms |
| Throughput | 2.16 requests/second |

## Result Summary

| Test | Users | Requests | Average | P95 | Error Rate |
|---|---:|---:|---:|---:|---:|
| Baseline | 1 | 5 | 7.60 ms | 30.00 ms | 0.00% |
| Load | 10 | 100 | 3.98 ms | 18.30 ms | 0.00% |
| Stress | 50 | 1,000 | 1.89 ms | 4.00 ms | 0.00% |
| Spike | 100 | 1,000 | 46.37 ms | 183.00 ms | 0.00% |
| Endurance | 10 | 5,760 | 2.50 ms | 4.00 ms | 0.00% |
| Data-driven | 1 | 10 | 5.30 ms | 23.00 ms | 0.00% |

## Key Observations

- All test executions completed with a `0.00%` error rate.
- The API remained stable during the five-minute endurance test.
- The stress test processed 1,000 requests without failures.
- The spike test produced the highest response times because 100 users started within one second.
- CSV parameterization successfully supplied dynamic order data.
- Response assertions verified expected HTTP status codes and response content.
- Results represent a local Docker environment and should not be treated as production benchmarks.

## Automation

The reusable PowerShell runner:

```text
scripts/run-jmeter-test.ps1
```

It performs the following tasks:

- Validates that the selected test plan exists
- Verifies that JMeter is available
- Removes conflicting previous output
- Runs JMeter in non-GUI mode
- Generates a JTL result file
- Generates an HTML dashboard
- Returns a clear success or failure message

## Continuous Integration

The GitHub Actions workflow:

```text
.github/workflows/performance-tests.yml
```

The workflow:

1. Checks out the repository
2. Configures Java 17
3. Installs Apache JMeter 5.6.3
4. Builds and starts the Docker API
5. Waits for API readiness
6. Runs the baseline test
7. Validates the JTL result
8. Captures API logs
9. Uploads test artifacts
10. Removes the Docker environment

The workflow was validated successfully through a pull-request check.

## Skills Demonstrated

- Performance-test planning
- JMeter test-plan development
- Baseline, load, stress, spike, and endurance testing
- API performance testing
- CSV data parameterization
- Dynamic JSON request generation
- Response assertions
- Non-GUI test execution
- HTML dashboard generation
- PowerShell automation
- Docker-based test environments
- GitHub Actions integration
- Automated result validation
- CI artifact publishing
- Performance-result analysis
- Git feature-branch and pull-request workflow

## Conclusion

The project provides a reproducible performance-testing framework for a local API.

It demonstrates test design, workload modelling, automated execution, result validation, reporting, documentation, and continuous integration using industry-relevant tools.