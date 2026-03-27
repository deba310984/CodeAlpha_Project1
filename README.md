# CodeAlpha CI/CD App

A simple Node.js web application built for a CI/CD pipeline project. It serves an HTML page with a heading and the current server time.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
node server.js
```

3. Open in your browser:

```text
http://localhost:3000
```

## Run with Docker

1. Build the Docker image:

```bash
docker build -t codealpha-cicd-app .
```

2. Run the container:

```bash
docker run -p 3000:3000 codealpha-cicd-app
```

3. Open in your browser:

```text
http://localhost:3000
```
