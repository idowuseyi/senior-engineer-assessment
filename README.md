# Senior Engineer Assessment Platform

A high-integrity, single-page assessment application designed to evaluate Senior-level candidates across AI/ML, DevOps, and Compliance (HIPAA/SOC 2). Built with Next.js 14, Tailwind CSS, and Bun runtime.

![Assessment Platform](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)
![Bun](https://img.shields.io/badge/Bun-Runtime-F9F1E1?style=flat-square&logo=bun)

## Features

### 🛡️ Anti-Cheat Engine
- **Tab Tracking**: Detects and logs every time the user switches tabs or leaves the window
- **Input Restrictions**: Disables Right-Click, Copy, Cut, and Paste within the application
- **DevTools Blocking**: Blocks F12, Cmd+Shift+I, Ctrl+Shift+I, and other inspector shortcuts
- **Text Selection Prevention**: Prevents text selection to discourage copying

### ⏱️ Secret Timer & Analytics
- **Duration Tracking**: Records total time from page load to submission
- **Focus Loss Counter**: Tracks number of times they left the tab
- **Data Passthrough**: All metadata injected into Tally.so hidden fields

### 📊 Reviewer Dashboard
- Protected with HTTP Basic Auth
- View all candidate submissions
- Integrity badges showing trust levels
- Score breakdowns with integrity multipliers

### 🔒 Security Hardening
- Content-Security-Policy headers
- HSTS (HTTP Strict Transport Security)
- X-Frame-Options protection
- XSS Protection headers

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (v1.0 or later)
- [Tally.so](https://tally.so) account

### Installation

```bash
# Clone or navigate to the project
cd assessment-platform

# Install dependencies
bun install
```

### Environment Setup

Create a `.env.local` file in the project root:

```bash
# Tally.so Form ID
# Create your form at https://tally.so and copy the form ID from the URL
# Example: If your form URL is https://tally.so/r/abc123, the ID is "abc123"
NEXT_PUBLIC_TALLY_FORM_ID=your_tally_form_id_here

# Reviewer Dashboard Credentials
# These protect the /review route with HTTP Basic Auth
REVIEWER_USERNAME=admin
REVIEWER_PASSWORD=your_secure_password_here
```

### Setting Up Tally.so

1. Create a new form at [Tally.so](https://tally.so)
2. Add the 24 assessment questions (see below)
3. Add **Hidden Fields** in your form settings:
   - `time_taken` (Number)
   - `tab_switches` (Number)
   - `devtools_attempts` (Number)
4. Copy your Form ID from the URL and add it to your `.env.local`

### Running Locally

```bash
# Development mode
bun run dev

# Build for production
bun run build

# Start production server
bun run start
```

Open [http://localhost:3000](http://localhost:3000) to view the assessment.
Access the reviewer dashboard at [http://localhost:3000/review](http://localhost:3000/review).

## Deployment to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-repo/assessment-platform)

### Manual Deployment

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel's project settings:
   - `NEXT_PUBLIC_TALLY_FORM_ID`
   - `REVIEWER_USERNAME`
   - `REVIEWER_PASSWORD`
4. Deploy!

## Assessment Questions

The platform includes 24 senior-level questions across 3 sections:

### Section I: AI/ML (8 Questions)
- Quantization trade-offs (AWQ, GPTQ, GGUF)
- LoRA vs Full Fine-tuning
- Semantic Drift in Vector DBs
- KV Cache Optimization
- RAG Document Versioning
- Triton Inference Server Configuration
- Data Lineage for LLMs
- Production LLM Monitoring

### Section II: DevOps (8 Questions)
- EKS 504 Timeout Troubleshooting
- CI/CD Secret Sprawl Prevention
- Zero Trust Without Sidecars
- Terraform State Locking at Scale
- OIDC for GitHub Actions
- Cost-Optimized Spot Orchestration
- Supply Chain Security (SLSA)
- Kubernetes CNI Troubleshooting

### Section III: Compliance (8 Questions)
- Right to be Forgotten with Immutable Backups
- HIPAA Automatic Log-off Implementation
- BAA Clauses for AI APIs
- Multi-tenant Data Isolation
- KMS Key Rotation Strategies
- SOC 2 Evidence Automation
- IAM Role Assumption Logging
- Audit Log Integrity

## Evaluation Framework

### Scoring Rubric (1-5 per question)

| Level | Description |
|-------|-------------|
| 1-2 (Junior/Mid) | Direct definition; ignores scalability or cost |
| 3-4 (Senior) | Mentions trade-offs, specific tools, security implications |
| 5 (Lead/Staff) | Addresses "The Why", failure modes, architectural maintenance |

### Integrity Multipliers

| Tab Switches | Multiplier | Status |
|--------------|------------|--------|
| 0 | 1.0x | ✅ Trusted |
| 1-3 | 0.8x | ⚠️ Caution |
| 4+ | 0.5x | 🚩 Flagged |

## Project Structure

```
assessment-platform/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main assessment page
│   │   ├── layout.tsx            # Root layout with metadata
│   │   ├── globals.css           # Global styles
│   │   └── review/
│   │       ├── layout.tsx        # Review layout
│   │       └── page.tsx          # Reviewer dashboard
│   ├── components/
│   │   ├── AssessmentContainer.tsx
│   │   ├── DevToolsBlocker.tsx
│   │   └── IntegrityBadge.tsx
│   ├── hooks/
│   │   └── useAntiCheat.ts       # Anti-cheat monitoring
│   └── lib/
│       └── auth.ts               # Auth utilities
├── middleware.ts                  # Route protection & headers
├── next.config.ts                 # Next.js configuration
└── package.json
```

## License

MIT License - see [LICENSE](LICENSE) for details.
