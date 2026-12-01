"""Create focused, hollow-outline report images and reproducible usage estimates.

The original Billing screenshot contains account identity in its header. This
script crops only the cost-summary card; it never copies the raw screenshot into
the report repository.
"""

from __future__ import annotations

import argparse
import json
from decimal import Decimal, getcontext
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
ASSET = ROOT / "static/images/jd-match-cv"
OUTPUT = ROOT / "docs/verification/2026-12-01-concurrent-cost-estimates.json"
BLUE = "#2563A6"


def font(size: int) -> ImageFont.ImageFont:
    for name in ("arial.ttf", "C:/Windows/Fonts/arial.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def ring(draw: ImageDraw.ImageDraw, number: str, x: int, y: int, size: int = 34) -> None:
    draw.ellipse((x, y, x + size, y + size), outline=BLUE, width=3)
    box = draw.textbbox((0, 0), number, font=font(18))
    tx = x + (size - (box[2] - box[0])) / 2 - box[0]
    ty = y + (size - (box[3] - box[1])) / 2 - box[1]
    draw.text((tx, ty), number, fill=BLUE, font=font(18))


def crop_and_mark(source: Path, destination: Path, box: tuple[int, int, int, int], marks: list[tuple[str, tuple[int, int, int, int], tuple[int, int]]]) -> None:
    image = Image.open(source).convert("RGB").crop(box)
    draw = ImageDraw.Draw(image)
    for number, rect, marker in marks:
        draw.rectangle(rect, outline=BLUE, width=3)
        ring(draw, number, marker[0], marker[1])
    destination.parent.mkdir(parents=True, exist_ok=True)
    image.save(destination, format="PNG", optimize=True)


def calculate() -> dict:
    getcontext().prec = 28
    D = Decimal

    # Published ap-southeast-1 rates from project source snapshot checked 2026-11-29.
    lambda_request = D("0.0000002")
    lambda_gb_second = D("0.0000166667")
    dynamo_read_unit = D("0.0000001425")
    dynamo_storage_gb_month = D("0.285")
    s3_storage_gb_month = D("0.025")
    cloudwatch_ingest_gb = D("0.70")
    cloudwatch_archive_gb_month = D("0.03")
    internet_transfer_gb = D("0.12")

    avg_duration_seconds = D("0.2")
    memory_gb = D("0.5")
    response_gb_per_request = D("0.00005")  # 50 KB, derived from 5 GB / 100,000 requests in Calculator base case.
    log_gb_per_request = D("0.000005")  # 0.5 GB / 100,000 requests in Calculator base case.
    compressed_log_fraction = D("0.15")
    log_retention_days = D("7")
    days_per_month = 30

    fixed_monthly = {
        "DynamoDB storage (1 GB)": dynamo_storage_gb_month,
        "S3 Standard storage (2.1 GB)": D("2.1") * s3_storage_gb_month,
    }
    fixed_total = sum(fixed_monthly.values(), D("0"))

    scenarios = []
    for concurrent_users in (1, 500, 1000):
        burst_requests = D(concurrent_users)
        monthly_requests = burst_requests * D(days_per_month)

        def variable_cost(requests: Decimal) -> dict[str, Decimal]:
            lambda_cost = requests * lambda_request + requests * avg_duration_seconds * memory_gb * lambda_gb_second
            dynamo_cost = requests * dynamo_read_unit  # one strongly consistent 1 KB read = 1 RRU
            transfer_cost = requests * response_gb_per_request * internet_transfer_gb
            log_gb = requests * log_gb_per_request
            log_ingest_cost = log_gb * cloudwatch_ingest_gb
            log_archive_gb_month = log_gb * compressed_log_fraction * log_retention_days / D("30")
            log_archive_cost = log_archive_gb_month * cloudwatch_archive_gb_month
            return {
                "Lambda API": lambda_cost,
                "DynamoDB reads": dynamo_cost,
                "Internet data transfer": transfer_cost,
                "CloudWatch log ingestion": log_ingest_cost,
                "CloudWatch retained logs (7-day retention)": log_archive_cost,
            }

        burst = variable_cost(burst_requests)
        monthly = variable_cost(monthly_requests)
        scenarios.append({
            "concurrentUsers": concurrent_users,
            "oneBurst": {
                "requests": int(burst_requests),
                "costsUsd": {name: str(value) for name, value in burst.items()},
                "incrementalTotalUsd": str(sum(burst.values(), D("0"))),
            },
            "dailyFor30Days": {
                "requestsPerMonth": int(monthly_requests),
                "fixedMonthlyCostsUsd": {name: str(value) for name, value in fixed_monthly.items()},
                "fixedMonthlyTotalUsd": str(fixed_total),
                "variableMonthlyCostsUsd": {name: str(value) for name, value in monthly.items()},
                "estimatedMonthlyTotalUsd": str(fixed_total + sum(monthly.values(), D("0"))),
                "estimatedAnnualTotalUsd": str((fixed_total + sum(monthly.values(), D("0"))) * D("12")),
            },
        })

    return {
        "calculatedAt": "2026-12-01",
        "region": "ap-southeast-1",
        "currency": "USD",
        "basis": "On-demand, published rates before Free Tier, credits, discounts and tax; derived from Calculator base assumptions and project rate snapshot.",
        "sourcePriceSnapshot": {
            "checkedAt": "2026-11-29",
            "projectPath": "Match-JD-CV/scripts/measurement/prices-snapshot.json",
            "projectRevision": "f606681038f11bb664a09c220502237c5a6f8c50",
            "services": ["AWS Lambda", "Amazon DynamoDB", "Amazon S3", "Amazon CloudWatch"],
            "internetTransferRateUsdPerGb": "0.12",
            "internetTransferRateSource": "AWS Pricing Calculator estimate dated 2026-11-30; base estimate uses 5 GB for USD 0.60.",
        },
        "model": {
            "concurrencyMeaning": "One simultaneous read-only API request per user; count alone does not determine monthly bill.",
            "monthlyFrequency": "One such burst per day for 30 days.",
            "lambda": "One x86_64 invocation per API request; 512 MB; average billed duration 200 ms.",
            "dynamoDb": "One strongly consistent 1 KB item read per request; 1 RRU; no writes.",
            "response": "50 KB Internet response per request, scaled from Calculator base assumption 5 GB / 100,000 requests.",
            "logs": "5 KB log ingest per request, scaled from Calculator base assumption 0.5 GB / 100,000 requests; average stored volume assumes even use, 15% compression, and template retention of 7 days.",
            "fixedMonthly": "1 GB DynamoDB storage and 2.1 GB S3 Standard storage. The Match-JD-CV template defaults EnableAsyncReview=false; no review worker, SQS queue, or review alarms are included.",
            "excluded": "CV upload/S3 requests, optional review worker and SQS activity, CloudWatch alarms/queries beyond 7-day logs, account-shared charges, load-related retries, extra frontend requests, tax, discounts, Free Tier, credits, and support.",
        },
        "scenarios": scenarios,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--billing-screenshot", type=Path, help="User-provided Billing dashboard screenshot; raw screenshot is not retained.")
    args = parser.parse_args()

    crop_and_mark(
        ASSET / "calculator-summary-2026-11-30.jpg",
        ASSET / "cost/calculator-summary-cropped-annotated-2026-11-30.png",
        (40, 240, 1055, 525),
        [
            ("1", (340, 95, 670, 200), (315, 96)),
            ("2", (685, 95, 1000, 200), (660, 96)),
        ],
    )
    crop_and_mark(
        ASSET / "calculator-services-2026-11-30.jpg",
        ASSET / "cost/calculator-services-cropped-annotated-2026-11-30.png",
        (40, 145, 1570, 680),
        [("3", (745, 0, 1000, 525), (710, 8))],
    )

    if args.billing_screenshot:
        crop_and_mark(
            args.billing_screenshot,
            ASSET / "cost/billing-cost-summary-cropped-annotated-2026-12-01.png",
            (400, 465, 1055, 882),
            [
                ("1", (68, 65, 316, 170), (0, 65)),
                ("2", (345, 205, 622, 325), (578, 169)),
            ],
        )

    result = calculate()
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps(result, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
