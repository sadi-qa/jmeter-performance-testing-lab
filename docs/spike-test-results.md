# Spike Test Results

## Test Objective

Evaluate how the local performance test API responds to a sudden increase in concurrent users.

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
| Virtual users | 100 |
| Ramp-up period | 1 second |
| Loop count per user | 10 |
| Think time | Disabled |
| Total requests | 1,000 |

## Assertions

- HTTP response code equals `200`
- Response body contains `"count":3`

## Test Results

| Metric | Result |
|---|---:|
| Samples | 1,000 |
| Failed requests | 0 |
| Error rate | 0.00% |
| Average response time | 46.37 ms |
| Minimum response time | 5 ms |
| Maximum response time | 428 ms |
| Median response time | 30.00 ms |
| 90th percentile | 81.00 ms |
| 95th percentile | 183.00 ms |
| 99th percentile | 332.99 ms |
| Throughput | 902.53 requests/second |

## Result

The spike test passed.

All 1,000 requests completed successfully with no HTTP errors or assertion failures.

## Interpretation

The sudden start of 100 virtual users increased response times compared with the load and stress tests.

The average response time increased to 46.37 ms, and the maximum response time reached 428 ms.

Despite the sudden traffic increase, the API maintained a 0.00% error rate.

The 95th percentile response time was 183.00 ms, meaning that 95% of requests completed within that time.

## Conclusion

The products endpoint successfully handled the configured traffic spike.

The API experienced measurable response-time degradation but remained available and returned valid responses for every request.