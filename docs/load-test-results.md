# Load Test Results

## Test Objective

Evaluate the local performance test API under a controlled workload of multiple concurrent users.

## Test Environment

- Test tool: Apache JMeter 5.6.3
- Java: Eclipse Temurin JDK 17
- Target application: Local Express API
- Application runtime: Docker
- Target URL: `http://127.0.0.1:3000`
- Endpoint: `GET /api/products`

## Workload Configuration

| Setting | Value |
|---|---:|
| Virtual users | 10 |
| Ramp-up period | 10 seconds |
| Loop count per user | 10 |
| Think time | 500 ms |
| Total requests | 100 |

## Assertions

- HTTP response code equals `200`
- Response body contains `"count":3`

## Test Results

| Metric | Result |
|---|---:|
| Samples | 100 |
| Failed requests | 0 |
| Error rate | 0.00% |
| Average response time | 3.98 ms |
| Minimum response time | 1 ms |
| Maximum response time | 33 ms |
| Median response time | 3.00 ms |
| 90th percentile | 4.90 ms |
| 95th percentile | 18.30 ms |
| 99th percentile | 32.92 ms |
| Throughput | 7.34 requests/second |

## Result

The load test passed.

All 100 requests completed successfully with no assertion failures or HTTP errors.

## Interpretation

The API remained stable under a workload of 10 concurrent virtual users.

The average response time remained below 4 ms, while 95% of requests completed within 18.30 ms.

The 500 ms think time intentionally limited request throughput to simulate user pacing instead of continuously sending requests.

## Conclusion

The products endpoint handled the configured load without errors or significant response-time degradation.

Higher workloads will be evaluated during stress and spike testing.