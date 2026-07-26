# Endurance Test Results

## Test Objective

Evaluate whether the local performance test API remains stable during a sustained workload.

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
| Test duration | 300 seconds |
| Think time | 500 ms |
| Loop count | Infinite during configured duration |
| Total requests | 5,760 |

## Assertions

- HTTP response code equals `200`
- Response body contains `"count":3`

## Test Results

| Metric | Result |
|---|---:|
| Samples | 5,760 |
| Failed requests | 0 |
| Error rate | 0.00% |
| Average response time | 2.50 ms |
| Minimum response time | 1 ms |
| Maximum response time | 44 ms |
| Median response time | 2.00 ms |
| 90th percentile | 3.00 ms |
| 95th percentile | 4.00 ms |
| 99th percentile | 11.00 ms |
| Throughput | 19.24 requests/second |

## Result

The endurance test passed.

All 5,760 requests completed successfully with no HTTP errors or assertion failures.

## Interpretation

The API remained stable throughout the five-minute test.

The average response time remained at 2.50 ms, while 95% of requests completed within 4.00 ms.

The workload maintained approximately 19.24 requests per second without increasing the error rate.

No progressive response-time degradation was observed during the test.

## Limitation

This was a short portfolio endurance test.

A production endurance test would normally run for several hours while monitoring:

- CPU usage
- Memory usage
- Network usage
- Container restarts
- Application logs
- Database connections
- Resource leaks

## Conclusion

The products endpoint remained responsive and stable during the configured sustained workload.

No failures, instability, or meaningful performance degradation were observed.