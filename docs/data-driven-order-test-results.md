# Data-Driven Order Test Results

## Test Objective

Verify that JMeter can read test data from a CSV file and create orders using different customers, products, and quantities.

## Test Environment

- Test tool: Apache JMeter 5.6.3
- Java: Eclipse Temurin JDK 17
- Target application: Local Express API
- Application runtime: Docker
- Target URL: `http://127.0.0.1:3000`
- Endpoint: `POST /api/orders`
- Test data source: `test-data/orders.csv`

## Workload Configuration

| Setting | Value |
|---|---:|
| Virtual users | 1 |
| Ramp-up period | 1 second |
| Loop count | 10 |
| CSV records | 10 |
| Think time | 500 ms |
| Total requests | 10 |

## CSV Variables

- `customerId`
- `productId`
- `quantity`

## Request Body

```json
{
  "customerId": "${customerId}",
  "productId": ${productId},
  "quantity": ${quantity}
}
```

## Assertions

- HTTP response code equals `201`
- Response body contains `"status":"CREATED"`

## Test Results

| Metric | Result |
|---|---:|
| Samples | 10 |
| Failed requests | 0 |
| Error rate | 0.00% |
| Average response time | 5.30 ms |
| Minimum response time | 2 ms |
| Maximum response time | 23 ms |
| Median response time | 3.00 ms |
| 90th percentile | 21.20 ms |
| 95th percentile | 23.00 ms |
| 99th percentile | 23.00 ms |
| Throughput | 2.16 requests/second |

## Result

The data-driven order test passed.

All 10 CSV records were processed successfully, and every order request returned HTTP status code `201`.

## Interpretation

JMeter successfully read customer, product, and quantity values from the CSV file.

Each request used a different CSV row, and the API returned a valid created-order response.

The low throughput is expected because the test used one virtual user and a 500 ms think time.

## Conclusion

The test demonstrates CSV parameterization, dynamic request bodies, JSON headers, response validation, and data-driven API testing with JMeter.