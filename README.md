# JMeter Performance Testing Lab

A practical performance-testing portfolio project built with Apache JMeter, Docker, PowerShell, and GitHub Actions.

## Project Goal

This project demonstrates how to plan, create, execute, validate, and analyze performance tests against a safe local API.

## Skills Demonstrated

- Performance test planning
- Apache JMeter test development
- Baseline testing
- Load testing
- Stress testing
- Spike testing
- Endurance testing
- CSV test-data parameterization
- Dynamic JSON request bodies
- HTTP response validation
- Command-line test execution
- Reusable PowerShell automation
- JMeter HTML report generation
- Docker-based test environments
- GitHub Actions CI integration
- Automated test-result validation
- CI artifact publishing
- Performance-result analysis
- Git feature-branch and pull-request workflow

## Test Target

The project uses a local Express API running inside Docker.

No performance tests are executed against public websites or systems without authorization.

### Available API Endpoints

- `GET /health`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/orders`
- `GET /api/simulate-delay`

## Implemented Test Types

### Baseline Test

Measures application performance under very low traffic.

Test plan:

```text
jmeter/baseline-test.jmx
```

### Load Test

Measures application performance under expected user traffic.

Test plan:

```text
jmeter/load-test.jmx
```

### Stress Test

Applies traffic beyond normal operating levels to evaluate system stability.

Test plan:

```text
jmeter/stress-test.jmx
```

### Spike Test

Evaluates how the application responds to a sudden increase in traffic.

Test plan:

```text
jmeter/spike-test.jmx
```

### Endurance Test

Evaluates application stability during a longer continuous workload.

Test plan:

```text
jmeter/endurance-test.jmx
```

### Data-Driven Order Test

Reads customer, product, and quantity values from a CSV file and sends parameterized order requests.

Test plan:

```text
jmeter/data-driven-order-test.jmx
```

Test data:

```text
test-data/orders.csv
```

## Key Metrics

- Average response time
- Minimum response time
- Maximum response time
- Median response time
- 90th percentile response time
- 95th percentile response time
- 99th percentile response time
- Throughput
- Requests per second
- Error rate
- Concurrent users

## Running the Local API

Start the Docker-based API from the project root:

```powershell
docker compose up -d
```

Verify that the container is running:

```powershell
docker compose ps
```

## Running Tests with the CLI Runner

The reusable PowerShell runner executes a JMeter test in non-GUI mode and generates:

- A `.jtl` result file
- A JMeter HTML dashboard
- A clear success or failure message

Script:

```text
scripts/run-jmeter-test.ps1
```

### Basic Usage

```powershell
& ".\scripts\run-jmeter-test.ps1" -TestPlan "baseline-test"
```

The `.jmx` extension is optional.

### Custom Output Name

```powershell
& ".\scripts\run-jmeter-test.ps1" -TestPlan "load-test" -OutputName "load-test-run"
```

Generated files are saved under:

```text
results/
reports/
```

Existing output files with the same name are removed before the new test starts.

## Continuous Integration

The GitHub Actions workflow runs the baseline performance test automatically.

Workflow file:

```text
.github/workflows/performance-tests.yml
```

The workflow runs when:

- A pull request targeting `main` changes performance-test files
- A push to `main` changes performance-test files
- It is started manually through GitHub Actions

### CI Workflow Process

The workflow:

1. Checks out the repository
2. Configures Java 17
3. Installs Apache JMeter 5.6.3
4. Builds and starts the Docker API
5. Waits for the API health check
6. Runs the baseline test in non-GUI mode
7. Checks the JTL file for failed samples
8. Captures Docker container logs
9. Uploads the JTL result and HTML report
10. Stops and removes the Docker environment

### CI Artifacts

Each workflow run uploads:

```text
results/ci-baseline-results.jtl
results/api-container.log
reports/ci-baseline-report/
```

The artifacts are retained for 14 days.

## Project Summary

A consolidated overview of the implemented test scenarios, verified metrics, observations, automation, and CI workflow is available here:

```text
docs/project-summary.md
```

## Test Result Documentation

Verified test results are documented under the `docs` directory:

```text
docs/
├── project-summary.md
├── baseline-test-results.md
├── load-test-results.md
├── stress-test-results.md
├── spike-test-results.md
├── endurance-test-results.md
└── data-driven-order-test-results.md
```

## Project Structure

```text
jmeter-performance-testing-lab/
├── .github/
│   └── workflows/
│       └── performance-tests.yml
├── app/
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── docs/
│   ├── baseline-test-results.md
│   ├── data-driven-order-test-results.md
│   ├── endurance-test-results.md
│   ├── load-test-results.md
│   ├── project-summary.md
│   ├── spike-test-results.md
│   └── stress-test-results.md
├── jmeter/
│   ├── baseline-test.jmx
│   ├── data-driven-order-test.jmx
│   ├── endurance-test.jmx
│   ├── load-test.jmx
│   ├── spike-test.jmx
│   └── stress-test.jmx
├── reports/
│   └── .gitkeep
├── results/
│   └── .gitkeep
├── scripts/
│   └── run-jmeter-test.ps1
├── test-data/
│   └── orders.csv
├── .gitignore
├── docker-compose.yml
└── README.md
```

## Current Status

Completed:

- Local Docker API
- Baseline test
- Load test
- Stress test
- Spike test
- Endurance test
- Data-driven order test
- Response assertions
- CSV parameterization
- HTML report generation
- Reusable PowerShell CLI runner
- GitHub Actions performance-test workflow
- Automated JTL result validation
- CI artifact publishing
- Individual test-result documentation
- Consolidated project summary

Planned:

- Final repository verification
- Final backup and release snapshot