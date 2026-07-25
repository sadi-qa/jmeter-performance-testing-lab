# Baseline Test Results

## Test Objective

Verify that the local performance test API responds successfully under minimal traffic and establish an initial response-time reference.

## Test Environment

- Test tool: Apache JMeter 5.6.3
- Java: Eclipse Temurin JDK 17
- Target application: Local Express API
- Application runtime: Docker
- Target URL: `http://127.0.0.1:3000`
- Endpoint: `GET /health`

## Workload Configuration

| Setting | Value |
|---|---:|
| Virtual users | 1 |
| Ramp-up period | 1 second |
| Loop count | 5 |
| Total requests | 5 |

## Assertions

- HTTP response code equals `200`
- Response body contains `"status":"UP"`

## Test Results

| Metric | Result |
|---|---:|
| Samples | 5 |
| Failed requests | 0 |
| Error rate | 0.00% |
| Average response time | 7.60 ms |
| Minimum response time | 2 ms |
| Maximum response time | 30 ms |
| Median response time | 2 ms |
| 90th percentile | 30 ms |
| 95th percentile | 30 ms |
| 99th percentile | 30 ms |
| Throughput | 116.28 requests/second |
| APDEX score | 1.000 |

## Result

The baseline test passed.

All requests returned HTTP status code `200`, and all response-body assertions passed.

## Interpretation

The health endpoint responded quickly under minimal traffic with no errors.

The percentile values are based on only five samples and should not be used to evaluate capacity or production readiness.

Larger workloads will be used during load, stress, spike, and endurance testing.