# Real-Time Collaborative Editor with AWS Deployment

A real-time collaborative code editor built using React, Node.js, Socket.IO, and Yjs, fully containerized with Docker and deployed on AWS ECS Fargate behind an Application Load Balancer.

---

## Features

- Real-time collaborative editing
- WebSocket communication using Socket.IO
- Shared document synchronization using Yjs
- Dockerized frontend and backend
- AWS ECS Fargate deployment
- AWS ECR container registry integration
- Application Load Balancer with health checks
- Scalable cloud deployment architecture

---

## Tech Stack

### Frontend
- React
- Vite

### Backend
- Node.js
- Express
- Socket.IO
- Yjs

### DevOps / Cloud
- Docker
- AWS ECS Fargate
- AWS ECR
- AWS Application Load Balancer
- Target Groups
- Health Checks

---

## Project Architecture

```text
User
   ↓
Application Load Balancer
   ↓
AWS ECS Fargate
   ↓
Docker Container
   ↓
Node.js + Socket.IO Server
```

---

## Docker Setup

### Build Backend Image

```bash
docker buildx build --platform linux/amd64 -t docker-aws/server:latest --load .
```

### Push to AWS ECR

```bash
docker push <your-ecr-uri>
```

---

## AWS Deployment

This project was deployed using:

- AWS ECS Fargate
- Application Load Balancer
- IP-based Target Groups
- Docker container images stored in AWS ECR

Health checks were configured for scalable deployment and service availability.

---

## Run Locally

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

---

## Backend Health Route

```bash
/health
```

---

## Future Improvements

- CI/CD with GitHub Actions
- HTTPS using AWS ACM
- Custom domain support
- Monitoring with CloudWatch
- Infrastructure as Code using Terraform

---

## Learning Outcomes

Through this project I learned:

- Docker containerization
- AWS ECS deployment
- Cloud networking and load balancing
- Target groups and health checks
- Production debugging
- Real-time communication systems
- DevOps deployment workflows

---

## Author

Tanay Chhabra
