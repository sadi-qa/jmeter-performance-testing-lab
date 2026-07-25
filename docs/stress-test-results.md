# Stress Test Results

## Test Objective

Evaluate the local performance test API under a significantly higher workload and observe whether response times or error rates increase.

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
| Virtual users | 50 |
| Ramp-up period | 10 seconds |
| Loop count per user | 20 |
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
| Average response time | 1.89 ms |
| Minimum response time | 0 ms |
| Maximum response time | 53 ms |
| Median response time | 1.00 ms |
| 90th percentile | 3.00 ms |
| 95th percentile | 4.00 ms |
| 99th percentile | 18.99 ms |
| Throughput | 102.67 requests/second |

## Result

The initial stress test passed.

All 1,000 requests completed successfully with no HTTP errors or assertion failures.

## Interpretation

The API remained stable under 50 virtual users and processed approximately 102.67 requests per second.

The 95th percentile response time remained at 4.00 ms, indicating that most requests completed quickly.

The maximum response time reached 53 ms, but this did not produce failures or sustained performance degradation.

## Limitation

This workload did not reach the application’s breaking point.

A complete stress test should progressively increase users or request volume until one or more of the following occurs:

- Response times increase significantly
- Error rates appear
- Throughput stops increasing
- The application becomes unstable
- Resource limits are reached

## Conclusion

The products endpoint handled the configured high workload without errors or meaningful response-time degradation.

Additional progressive stress stages are required to identify the system’s capacity limit.