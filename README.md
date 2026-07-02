# 23BCE0246-DevOps-Project

## Overview

This project demonstrates a complete DevOps workflow for deploying and monitoring a static website using GitHub, Jenkins, Docker, Kubernetes, Graphite, Grafana, and Nagios.

## Features

- Version control using GitHub
- Automated build using Jenkins
- Docker containerization
- Kubernetes deployment using Minikube
- Monitoring using Nagios
- Metrics collection using Graphite
- Dashboard visualization using Grafana

## Tech Stack

- HTML
- CSS
- JavaScript
- Git & GitHub
- Jenkins
- Docker
- Kubernetes (Minikube)
- Graphite
- Grafana
- Nagios

## Project Structure

```
23BCE0246-DevOps-Project/
│── index.html
│── css/
│── js/
│── images/
│── Dockerfile
│── README.md
```

## Docker Commands

Build Docker Image

```bash
docker build -t 23bce0246-devops-project .
```

Run Docker Container

```bash
docker run -d -p 8081:80 --name devops-container 23bce0246-devops-project
```

## Kubernetes

Start Minikube

```bash
minikube start --driver=docker
```

Check Cluster

```bash
kubectl get nodes
```

## Monitoring

- Grafana: http://localhost:3000
- Graphite: http://localhost
- Nagios: http://localhost:8082

## Application

Application URL:

```
[http://localhost:8081](https://23-bce-0246-dev-ops-project.vercel.app/)
```

## GitHub Repository

```
https://github.com/Rahul-Matrixx/23BCE0246-DevOps-Project
```

## Author

**Rahul Kumar**

Registration Number: **23BCE0246**

VIT Vellore
