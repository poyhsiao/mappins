# Use Bun as the base image
FROM oven/bun:1.2.21-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json ./

# Install dependencies using bun
RUN bun install

# Copy source code
COPY . .

# Build the package
RUN bun run build

# This is a library package, so we don't need to start an application