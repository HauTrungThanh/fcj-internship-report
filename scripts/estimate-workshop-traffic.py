"""Print the section 5.5 browsing model as JSON (no AWS calls)."""

import json
from decimal import Decimal as D


REGION = "ap-southeast-1"
PRICE_LIST = "https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws"
CATALOGS = {
    service: f"{PRICE_LIST}/{service}/current/{REGION}/index.json"
    for service in ("AWSLambda", "AmazonDynamoDB", "AmazonS3", "AmazonCloudWatch")
}
CALCULATOR = "https://calculator.aws/#/estimate?id=29d1ac87c73803a97c602642ba601f9f97988ba8"

# Singapore first paid rates. Treat allowances and credits separately.
RATES = {
    "lambdaRequest": D("0.0000002"),
    "lambdaX86GbSecond": D("0.0000166667"),
    "dynamoReadUnit": D("0.0000001425"),
    "dynamoStandardGbMonth": D("0.285"),
    "s3StandardGbMonth": D("0.025"),
    "cloudWatchStandardIngestGb": D("0.70"),
    "cloudWatchArchiveGbMonth": D("0.03"),
    "cloudWatchStandardAlarmMetricMonth": D("0.10"),
    "internetOutboundGb": D("0.12"),
}

DAYS = 30
REQUESTS_PER_VISIT = 5
RRU_PER_VISIT = 2
SECONDS_PER_REQUEST = D("0.2")
MEMORY_GB = D("0.5")
OUTBOUND_GB_PER_VISIT = D("0.00025")
LOG_GB_PER_VISIT = D("0.000025")
LOG_RETENTION_DAYS = 7
LOG_STORED_FRACTION = D("0.15")
FIXED_USD = {
    "DynamoDB": 1 * RATES["dynamoStandardGbMonth"],
    "S3": D("2.1") * RATES["s3StandardGbMonth"],
    "CloudWatch alarms": 3 * RATES["cloudWatchStandardAlarmMetricMonth"],
}


def monthly_traffic_usd(visits: int) -> dict[str, D]:
    requests = visits * REQUESTS_PER_VISIT
    ingest = visits * LOG_GB_PER_VISIT
    archive = ingest * LOG_STORED_FRACTION * LOG_RETENTION_DAYS / DAYS
    return {
        "Lambda API": requests * (
            RATES["lambdaRequest"] + MEMORY_GB * SECONDS_PER_REQUEST * RATES["lambdaX86GbSecond"]
        ),
        "DynamoDB reads": visits * RRU_PER_VISIT * RATES["dynamoReadUnit"],
        "Internet outbound": visits * OUTBOUND_GB_PER_VISIT * RATES["internetOutboundGb"],
        "CloudWatch logs": ingest * RATES["cloudWatchStandardIngestGb"]
        + archive * RATES["cloudWatchArchiveGbMonth"],
    }


def report() -> dict:
    fixed = sum(FIXED_USD.values())
    scenarios = []
    for visitors in (0, 500, 1000, 5000):
        visits = visitors * DAYS
        costs = monthly_traffic_usd(visits)
        extra = sum(costs.values())
        rps = visitors * REQUESTS_PER_VISIT  # all requests spread evenly over one second
        scenarios.append({
            "visitsPerDailyBurst": visitors,
            "requestsPerMonth": visits * REQUESTS_PER_VISIT,
            "requestRateOverOneSecond": rps,
            "averageLambdaConcurrencyAt200ms": rps * SECONDS_PER_REQUEST,
            "readUnitsOverOneSecond": visitors * RRU_PER_VISIT,
            "incrementalUsdPerBurst": extra / DAYS,
            "incrementalMonthlyUsdByService": costs,
            "incrementalMonthlyUsd": extra,
            "totalMonthlyUsd": fixed + extra,
        })

    return {
        "region": REGION,
        "currency": "USD",
        "priceListCheckedOn": "2026-12-05",
        "sources": CATALOGS | {"internetOutbound": CALCULATOR},
        "basis": "First paid on-demand rates, without free allowances, credits or tax.",
        "rateUsd": RATES,
        "workload": {
            "daysPerMonth": DAYS,
            "burstsPerDay": 1,
            "secondsPerBurst": 1,
            "requestsPerBrowseVisit": REQUESTS_PER_VISIT,
            "dynamoReadUnitsPerVisit": RRU_PER_VISIT,
            "averageSecondsPerRequest": SECONDS_PER_REQUEST,
            "lambdaMemoryGb": MEMORY_GB,
            "internetGbPerVisit": OUTBOUND_GB_PER_VISIT,
            "ingestedLogGbPerVisit": LOG_GB_PER_VISIT,
            "logRetentionDays": LOG_RETENTION_DAYS,
            "logStoredFraction": LOG_STORED_FRACTION,
            "monthlyDynamoStorageGb": 1,
            "monthlyS3StorageGb": D("2.1"),
            "standardAlarmMetrics": 3,
            "excluded": "CV submission and review, writes, retries, extra S3 requests, monitoring queries and account-shared fees.",
        },
        "fixedMonthlyUsdByService": FIXED_USD,
        "fixedMonthlyUsd": fixed,
        "incrementalUsdPerBrowseVisit": sum(monthly_traffic_usd(1).values()),
        "scenarios": scenarios,
    }


if __name__ == "__main__":
    print(json.dumps(report(), default=str, indent=2))
