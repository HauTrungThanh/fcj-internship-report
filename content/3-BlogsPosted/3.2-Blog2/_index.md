---
title: "Background processing with DynamoDB Streams and Lambda"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 3.2. </b> "
---

**Status:** Draft. **Published date:** [NEED USER INPUT]. **Published URL:** [NEED USER INPUT]. **Post screenshot:** missing.

> Unpublished draft. Full AWS worker acceptance has not been completed.

## Problem

CV text extraction can lengthen request latency. A background worker allows earlier API acknowledgement but introduces retries, duplicates, and stalled records.

## Service flow

The API writes application metadata to DynamoDB. Streams produces records and the event source mapping invokes a Lambda worker. The worker reads the CV from S3, validates state, and writes results using conditional updates.

Delivery can happen more than once. Processing must be idempotent, preserve the application's criterion snapshot, and distinguish transient failures from files requiring manual review. Retries alone are insufficient without limits and observability.

## Recovery

CloudWatch tracks errors, IteratorAge, and the failure queue. The current SQS failure destination retains failure information after retries or expiry; it is not the input queue and does not imply that complete payloads/CVs are available for replay.

A runbook should identify the application, inspect the object, classify failure, and safely reprocess it. Feedback on controlled replay with durable processing history would be valuable.

## References

- [Lambda with DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html)
- [Stream mapping error handling](https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html)
- [Conditional expressions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html)

#FirstCloudJourney #FirstCloudAIJourney #AWS #Serverless #AWSLambda #DynamoDB #AmazonSQS #CloudWatch
