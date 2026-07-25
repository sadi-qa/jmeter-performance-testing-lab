# JMeter Performance Testing Lab

A practical performance-testing portfolio project built with Apache JMeter, Docker, and GitHub Actions.

## Project Goal

This project demonstrates how to plan, create, execute, and analyze performance tests against a safe local API.

## Skills Demonstrated

- Performance test planning
- Apache JMeter test development
- Baseline testing
- Load testing
- Stress testing
- Spike testing
- Endurance testing
- Test-data parameterization
- Response validation
- Command-line test execution
- HTML report generation
- Docker-based test environments
- GitHub Actions integration
- Performance-result analysis

## Test Target

The project uses a local API running inside Docker.

No load tests will be executed against public websites or systems without permission.

## Planned Test Types

### Baseline Test

Measures application performance with very low traffic.

### Load Test

Checks application performance under expected user traffic.

### Stress Test

Increases traffic until the application becomes slow or unstable.

### Spike Test

Checks how the application reacts to a sudden traffic increase.

### Endurance Test

Checks whether the application remains stable during a longer test.

## Key Metrics

- Response time
- 90th percentile response time
- 95th percentile response time
- Throughput
- Requests per second
- Error rate
- Concurrent users

## Project Structure

```text
jmeter-performance-testing-lab/
├── app/
├── docs/
├── jmeter/
├── reports/
├── results/
├── scripts/
├── test-data/
├── .gitignore
└── README.md
```

## Current Status

Project setup is in progress.