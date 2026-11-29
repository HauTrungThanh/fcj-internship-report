---
title: "Slow images: from asset sizing to caching"
date: 2026-11-30T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 3.3. </b> "
---

**Status:** Draft. **Published date:** [NEED USER INPUT]. **Published URL:** [NEED USER INPUT]. **Post screenshot:** missing.

> Unpublished draft. CloudFront is proposed and is not part of the deployed infrastructure.

## Problem

Large images can delay a page even when APIs are fast. Compression alone is insufficient when responsive sizing is wrong or cache settings expose private responses.

## Layered approach

Prepare multiple WebP sizes, select them using srcset/sizes, and lazy-load below-the-fold content. Prioritize the hero instead of enlarging a small source. Cache hashed assets for long periods and apply a separate update policy to HTML.

If delivery remains a measured bottleneck, consider private S3 static assets through CloudFront with Origin Access Control. Keep authenticated APIs and personal profiles separate from public-asset caching. Do not cache private responses merely to increase hit rate.

## Evidence

Compare the same device, viewport, network conditions, and cache state. Record image bytes, waterfalls, LCP, and functional regressions before/after. Local timings are not cloud results; no controlled improvement figure is currently available.

Suggestions for cache policies serving both public pages and private recruitment data would help the next iteration.

## References

- [CloudFront cache behaviors](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesCacheBehavior.html)
- [S3 Origin Access Control](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)
- [CloudFront cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html)

#FirstCloudJourney #FirstCloudAIJourney #AWS #CloudFront #AmazonS3 #WebPerformance #Caching
