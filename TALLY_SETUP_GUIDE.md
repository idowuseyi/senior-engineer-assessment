# Step-by-Step Guide: Creating the Assessment Form on Tally.so

## Overview
This guide walks you through creating the Senior Engineer Assessment form on Tally.so with all 24 questions and hidden tracking fields.

---

## Step 1: Create Your Tally Account & Form

1. Go to [tally.so](https://tally.so) and sign up/log in
2. Click **"Create form"** or the **"+"** button
3. Select **"Start from scratch"**
4. Name your form: `Senior Engineer Assessment`

---

## Step 2: Configure Hidden Fields (Critical!)

These fields capture the anti-cheat data from your platform.

1. Click the **⚙️ Settings** icon (gear) in the top-right
2. Go to **"Hidden fields"** section
3. Add these three hidden fields:

| Field Name | Type |
|------------|------|
| `time_taken` | Number |
| `tab_switches` | Number |
| `devtools_attempts` | Number |

4. Click **Save**

> ⚠️ **Important**: The field names must match EXACTLY (lowercase with underscores)

---

## Step 3: Add Form Introduction

1. Click in the form editor
2. Add a **"Heading"** block: `Senior Engineer Assessment`
3. Add a **"Paragraph"** block with instructions:

```
This assessment evaluates your experience across AI/ML, DevOps, and Compliance.

• 24 questions across 3 sections
• Mix of multiple-choice and written responses
• Answer based on real-world experience
• Estimated time: 45-60 minutes
```

---

## Step 4: Create Section 1 - AI/ML (8 Questions)

### Add Section Header
1. Add a **"Heading"** block: `Section I: AI/ML`
2. Add a **"Divider"** for visual separation

### Q1: Quantization Trade-offs (MCQ)
1. Click **"+"** → Select **"Multiple choice"**
2. Set the question:
   ```
   When deploying a Llama-3-70B model for production inference, which quantization technique provides the best perplexity-to-memory ratio while maintaining acceptable latency?
   ```
3. Add these options:
   - `A) GPTQ - Best for GPU inference with good perplexity retention`
   - `B) AWQ - Activation-aware, better preserves salient weights`
   - `C) GGUF - CPU-friendly but higher memory footprint`
   - `D) BitsAndBytes NF4 - Dynamic quantization with QLoRA compatibility`
4. Toggle **"Required"** ON

### Q2: LoRA vs Fine-tuning (Long Text)
1. Click **"+"** → Select **"Long text"**
2. Set the question:
   ```
   Describe a scenario where LoRA fine-tuning would outperform full parameter fine-tuning in a multi-tenant environment. Include specific considerations for tenant isolation, compute efficiency, and model serving architecture.
   ```
3. Toggle **"Required"** ON

### Q3: Semantic Drift (Long Text)
1. Add **"Long text"**
2. Question:
   ```
   How do you mitigate "Semantic Drift" in a vector database as your underlying embedding model is updated? Describe your re-indexing strategy and how you handle cross-version query compatibility during the transition.
   ```

### Q4: KV Cache (MCQ)
1. Add **"Multiple choice"**
2. Question:
   ```
   In a high-throughput LLM serving environment, your KV cache is causing OOM errors despite adequate GPU memory. What is the most effective mitigation that maintains generation quality?
   ```
3. Options:
   - `A) Reduce max sequence length uniformly`
   - `B) Implement PagedAttention with dynamic memory allocation`
   - `C) Switch to sliding window attention`
   - `D) Increase batch size to amortize cache overhead`

### Q5: RAG Versioning (Long Text)
1. Add **"Long text"**
2. Question:
   ```
   How do you handle document versioning and stale embeddings in a high-velocity RAG pipeline where source documents are updated frequently? Describe your invalidation strategy and how you maintain citation accuracy.
   ```

### Q6: Triton Configuration (Long Text)
1. Add **"Long text"**
2. Question:
   ```
   You're deploying multiple LLM variants on Triton Inference Server with varying latency SLAs. Describe your model repository structure, dynamic batching configuration, and instance group strategy for GPU utilization.
   ```

### Q7: Data Lineage (MCQ)
1. Add **"Multiple choice"**
2. Question:
   ```
   When implementing data lineage tracking for LLM training datasets, which approach provides the best balance of auditability and storage efficiency?
   ```
3. Options:
   - `A) Full dataset snapshots at each training run`
   - `B) Git-LFS with DVC for versioned data pointers`
   - `C) Delta Lake with time-travel queries`
   - `D) Append-only logs with content-addressable hashes`

### Q8: LLM Monitoring (Long Text)
1. Add **"Long text"**
2. Question:
   ```
   Describe your monitoring strategy for detecting model degradation in production LLMs. Include specific metrics, alerting thresholds, and your approach to distinguishing between model drift vs. data distribution shift.
   ```

---

## Step 5: Create Section 2 - DevOps (8 Questions)

### Add Section Header
1. Add a **"Page break"** (optional, for multi-page form)
2. Add **"Heading"**: `Section II: DevOps`
3. Add **"Divider"**

### Q9: EKS 504 Timeouts (MCQ)
```
You are seeing persistent 504 Gateway Timeouts on an EKS cluster during peak traffic, but Pod CPU/RAM is at 40%. What is the most likely bottleneck?
```
Options:
- `A) Node Conntrack table exhaustion`
- `B) CoreDNS latency and throttling`
- `C) Subnet IP exhaustion (ENI limits)`
- `D) NLB target group stickiness misconfiguration`

### Q10: Secret Sprawl Prevention (Long Text)
```
Design a CI/CD strategy that prevents "Secret Sprawl" while maintaining developer velocity in a monorepo. Include your approach to secret injection, rotation, and audit logging.
```

### Q11: Zero Trust (Long Text)
```
How would you implement a "Zero Trust" network policy between microservices in a service mesh without using sidecars? Describe the trade-offs compared to sidecar-based approaches.
```

### Q12: Terraform State (MCQ)
```
In a multi-team environment running Terraform at scale, which state management approach minimizes blast radius while maintaining collaboration?
```
Options:
- `A) Single S3 backend with DynamoDB locking`
- `B) Terraform Cloud workspaces per team`
- `C) GitOps with Atlantis and per-service state files`
- `D) Local state with manual state push`

### Q13: OIDC GitHub Actions (Long Text)
```
Explain how you would configure OIDC federation between GitHub Actions and AWS to eliminate long-lived credentials. Include the trust policy structure and how you scope permissions per repository/branch.
```

### Q14: Spot Orchestration (Long Text)
```
Design a cost-optimized Kubernetes node strategy using spot instances that maintains 99.9% workload availability. Describe your interruption handling and capacity diversification approach.
```

### Q15: Supply Chain Security (MCQ)
```
Which CI/CD practice provides the strongest defense against supply chain attacks in container image builds?
```
Options:
- `A) Scanning images with Trivy after build`
- `B) Using distroless base images`
- `C) Implementing SLSA Level 3 provenance attestation`
- `D) Pinning all dependencies to specific versions`

### Q16: CNI Troubleshooting (Long Text)
```
You're experiencing intermittent pod-to-pod communication failures in a large EKS cluster using the VPC CNI. Pods can sometimes reach each other but fail randomly. Describe your troubleshooting approach and likely root causes.
```

---

## Step 6: Create Section 3 - Compliance (8 Questions)

### Add Section Header
1. Add **"Page break"** (optional)
2. Add **"Heading"**: `Section III: HIPAA & SOC 2 Compliance`
3. Add **"Divider"**

### Q17: Right to be Forgotten (Long Text)
```
How do you handle "Right to be Forgotten" (GDPR/SOC2) when user data is stored in immutable backups or transaction logs? Describe your technical approach and legal considerations.
```

### Q18: HIPAA Auto Log-off (MCQ)
```
Under HIPAA, what is the technical requirement for "Automatic Log-off" and where should it be implemented for maximum effectiveness?
```
Options:
- `A) 15-minute timeout at the application session level`
- `B) Idle timeout at the Load Balancer with sticky sessions`
- `C) Client-side inactivity detection with server-side session invalidation`
- `D) Screensaver lock with separate application timeout`

### Q19: BAA for AI APIs (Long Text)
```
You are using a 3rd party AI API (e.g., Anthropic) for processing PHI. What specific technical and contractual clauses must be in the BAA to ensure HIPAA compliance for PHI data transit?
```

### Q20: Multi-tenant Isolation (Long Text)
```
In a multi-tenant SaaS, how do you strictly enforce HIPAA-compliant data isolation at the DB layer without sacrificing query performance? Describe your schema design and access control implementation.
```

### Q21: KMS Key Rotation (MCQ)
```
When implementing encryption-at-rest with AWS KMS for HIPAA compliance, which key rotation strategy minimizes operational risk while meeting compliance requirements?
```
Options:
- `A) Automatic annual rotation with AWS-managed keys`
- `B) Customer-managed keys with 90-day manual rotation`
- `C) Automatic rotation with versioned data key caching`
- `D) Bring Your Own Key (BYOK) with external HSM`

### Q22: SOC 2 Evidence Automation (Long Text)
```
Describe your approach to automating evidence collection for SOC 2 Type II audits. Include specific tooling, evidence types, and how you maintain continuous compliance.
```

### Q23: IAM Role Logging (Long Text)
```
How do you implement comprehensive audit logging for IAM role assumptions in a cross-account AWS environment? Describe your centralized logging architecture and anomaly detection approach.
```

### Q24: Audit Log Integrity (MCQ)
```
Which approach provides the strongest integrity guarantee for audit logs that may be used as legal evidence?
```
Options:
- `A) Write-once S3 bucket with Object Lock`
- `B) Centralized SIEM with role-based access`
- `C) Blockchain-anchored log hashes with merkle proofs`
- `D) Encrypted logs with separate key management`

---

## Step 7: Add Contact Information Fields

1. Add a **"Page break"**
2. Add **"Heading"**: `Contact Information`
3. Add **"Short text"** field: `Full Name` (Required)
4. Add **"Email"** field: `Email Address` (Required)
5. Add **"Short text"** field: `LinkedIn Profile` (Optional)

---

## Step 8: Configure Form Settings

1. Click **⚙️ Settings**
2. Configure:
   - **"Show progress bar"**: ON
   - **"Show question numbers"**: ON
   - **"Shuffle questions"**: OFF (keep sections ordered)

### Thank You Page
1. Go to **"After submission"**
2. Customize message:
   ```
   Thank you for completing the Senior Engineer Assessment!
   
   Your responses have been recorded. Our team will review your submission and contact you within 5-7 business days.
   ```

### Notifications
1. Go to **"Notifications"**
2. Enable **"Email me on new submission"**

---

## Step 9: Get Your Form ID

1. Click **"Share"** or **"Publish"**
2. Your form URL will look like: `https://tally.so/r/abc123XYZ`
3. The Form ID is the last part: **`abc123XYZ`**
4. Copy this ID

---

## Step 10: Add Form ID to Your Platform

1. Create `.env.local` in your project root:
   ```bash
   NEXT_PUBLIC_TALLY_FORM_ID=abc123XYZ
   REVIEWER_USERNAME=admin
   REVIEWER_PASSWORD=your_secure_password_here
   ```

2. Restart your dev server:
   ```bash
   bun run dev
   ```

3. Visit `http://localhost:3000` - your form should now appear!

---

## Verification Checklist

- [ ] All 24 questions added
- [ ] Hidden fields created: `time_taken`, `tab_switches`, `devtools_attempts`
- [ ] All questions marked as Required
- [ ] Form ID copied to `.env.local`
- [ ] Thank you page configured
- [ ] Email notifications enabled

---

## Tips

- **Testing**: Use Tally's "Preview" mode to test before going live
- **Responses**: View submissions at `tally.so/forms/YOUR_FORM_ID/submissions`
- **Hidden Data**: The hidden fields will show with each submission, showing time and integrity metrics
