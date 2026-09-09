terraform {
  required_version = ">= 1.5"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

variable "aws_region" {
  default = "ap-south-1"
}

variable "environment" {
  default = "dev"
}

variable "project_name" {
  default = "digital-guardian"
}

# Phase 1: Uncomment and configure VPC, RDS PostgreSQL, Redis, S3, ECS
# See docs/architecture/aws-dev-setup.md

output "phase" {
  value = "0-stub"
}
