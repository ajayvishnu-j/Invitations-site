provider "aws" {
  region = "ap-south-2"
}

resource "aws_instance" "terraform" {
  ami                    = "ami-00ec3366ec6597637"
  instance_type          = "t3.micro"
  subnet_id              = data.aws_subnet.selected.id
  vpc_security_group_ids = [data.aws_security_group.selected.id]
}

# vpc_configs

variable "vpc_id" {}

data "aws_vpc" "selected" {
  id = var.vpc_id
}

# subnet

variable "subnet_id" {}

data "aws_subnet" "selected" {
  id     = var.subnet_id
  vpc_id = data.aws_vpc.selected.id
}

# Security_group

variable "security_group_id" {}

data "aws_security_group" "selected" {
  id = var.security_group_id
}