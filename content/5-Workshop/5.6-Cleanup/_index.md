---
title: "Lab resource cleanup"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
---

## 1. Scope

This section explains how to identify lab resources before cleanup. The stack serving the demo website is out of scope. A `ap-southeast-1` capture dated **29 November 2026** lists only `jd-match-cv-demo` and `jd-match-cv-artifacts`; it does not establish that `jd-match-cv-workshop` exists.

![Landscape CloudFormation capture: Region and two existing stacks, 29 November 2026](../../../images/jd-match-cv/workshop/5-4-1-b-stacks-landscape-annotated.png)

**How to read the image:** (1) Singapore Region; (2) demo stack name and status; (3) artifact stack name and status. Callouts use hollow outlines. This capture does not prove that a lab was created or cleaned up.

## 2. Checks before opening the delete action

1. Sign in to the Console with an authorized identity. Select **Asia Pacific (Singapore)** in the Region selector at the top right; confirm the URL/Region is `ap-southeast-1`.
2. Find **CloudFormation** with the service search, open **Stacks**, and compare the exact stack name with the lab record. Do not select `jd-match-cv-demo` or `jd-match-cv-artifacts`.
3. If the lab stack exists, open it and review **Stack info**, **Resources**, **Outputs**, **Events**, **Tags**, and **Template**. Verify its name, owner, Region, and physical IDs; inspect `DeletionPolicy` and `UpdateReplacePolicy` in the deployed template.
4. Identify the artifact bucket from the `ArtifactBucketName` output; do not guess its name. Check for shared use, data to retain, versioning, and Object Lock. Confirm retention and backup decisions with the data owner before proceeding.
5. Stop if the stack is not the intended lab, a resource is shared, its policy is unclear, or data-retention decisions are incomplete.

**Evidence to add — `MISSING EVIDENCE`:** a landscape capture of the actual lab stack's **Resources/Outputs/Template** and verified retention settings, with identifiers redacted. Do not substitute screenshots from the sample workshop.

## 3. Stop at the Delete confirmation dialog

Only after the responsible operator has verified the lab, deletion authority, and data-retention decisions, open **CloudFormation → Stacks → select the exact lab stack**. Choose **Delete** on the stack page. When the confirmation dialog appears, capture a landscape screenshot showing the stack name and warning, then **stop at the dialog; do not confirm deletion**.

This report does not perform deletion. Do not delete a demo/production stack, confirm the dialog, or delete buckets, objects, tables, logs, or roles. No `DELETE_COMPLETE` result is claimed.

**Evidence to add — `MISSING EVIDENCE`:** the confirmation dialog for a verified lab stack. Capture only before confirmation; redact account IDs/ARNs if shown.

### References

- [AWS deployment workshop](../5.4-AWS/)
- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [DeletionPolicy — AWS documentation](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html)
- [S3 Versioning — AWS documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)
