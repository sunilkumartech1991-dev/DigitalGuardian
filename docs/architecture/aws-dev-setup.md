# AWS Dev Environment Setup — Phase 1

Phase 0 delivers Terraform stub only. Phase 1 provisions:

| Resource | Purpose |
|----------|---------|
| VPC + subnets | Network isolation |
| RDS PostgreSQL | Users, checks, scam_intel |
| ElastiCache Redis | Rate limits, reputation cache |
| S3 | Screenshot uploads |
| ECS Fargate | API containers |
| Secrets Manager | DB credentials, AI API keys |
| API Gateway / ALB | Public HTTPS |

## Prerequisites

- AWS account with billing enabled
- IAM user/role for Terraform
- Domain + ACM certificate (staging)

## Commands (Phase 1)

```bash
cd infra/terraform
terraform init
terraform plan -var="environment=dev"
terraform apply -var="environment=dev"
```

## Connection strings

Store in AWS Secrets Manager — never commit to git.
