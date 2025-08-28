# System Design Document - Mappins

Version: 1.0.0
Created: 2025-08-28
Updated: 2025-08-28
Author: Kim Hsiao

## 1. Introduction

### 1.1 Purpose

This document describes the system design for Mappins, a community platform for map-based information sharing. It outlines the architecture, components, data flow, and technical decisions that guide the development of the platform.

### 1.2 Scope

This document covers the overall system architecture, microservices design, database schema, API specifications, and user interface design for the Mappins platform.

### 1.3 References

- Product Requirements Document (PRD)
- Technical Stack Documentation
- Domain-Driven Design Principles
- Behavior-Driven Development Practices

## 2. System Architecture

### 2.1 High-Level Architecture

Mappins follows a microservices architecture with the following components:

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │   API Gateway    │    │   Backend       │
│   (Web/Mobile/  │◄──►│   (Nginx)        │◄──►│   Services      │
│   Desktop)      │    │                  │    │                 │
└─────────────────┘    └──────────────────┘    │  ┌────────────┐ │
                                               │  │ User       │ │
┌─────────────────┐    ┌──────────────────┐    │  │ Service    │ │
│   Data Layer    │◄──►│   Message        │◄──►│  ├────────────┤ │
│                 │    │   Broker         │    │  │ Location   │ │
│ ┌─────────────┐ │    │   (RabbitMQ)     │    │  │ Service    │ │
│ │ PostgreSQL  │ │    │                  │    │  ├────────────┤ │
│ ├─────────────┤ │    └──────────────────┘    │  │ Version    │ │
│ │ Redis       │ │                            │  │ Control    │ │
│ ├─────────────┤ │    ┌──────────────────┐    │  │ Service    │ │
│ │ MeiliSearch │ │◄──►│   File Storage   │◄──►│  ├────────────┤ │
│ ├─────────────┤ │    │   (MinIO)        │    │  │ Blog       │ │
│ │ MinIO       │ │    │                  │    │  │ Service    │ │
│ └─────────────┘ │    └──────────────────┘    │  ├────────────┤ │
└─────────────────┘                            │  │ Social     │ │
                                               │  │ Service    │ │
                                               │  ├────────────┤ │
                                               │  │ File       │ │
                                               │  │ Service    │ │
                                               │  ├────────────┤ │
                                               │  │ Search     │ │
                                               │  │ Service    │ │
                                               │  ├────────────┤ │
                                               │  │ Admin      │ │
                                               │  │ Service    │ │
                                               │  ├────────────┤ │
                                               │  │ Chat       │ │
                                               │  │ Service    │ │
                                               │  └────────────┘ │
                                               └─────────────────┘
```

### 2.2 Technology Stack

#### 2.2.1 Frontend

- Web: React 18.3.1 + TypeScript + Vite
- Mobile: React Native 0.75.2 + Expo 51.0.20
- Desktop: Electron + React
- Map Service: OpenStreetMap + Leaflet
- Editor: TinyMCE / Quill.js + Markdown support
- State Management: Zustand / Redux Toolkit
- UI Framework: Shadcn UI + Tailwind CSS
- i18n: React i18next (Traditional Chinese/Simplified Chinese/English)

#### 2.2.2 Backend (Microservices)

- API Gateway: Nginx
- User Service: Port 3001 (NestJS v11.1.6)
- Location Service: Port 3002 (NestJS v11.1.6)
- Version Control Service: Port 3003 (NestJS v11.1.6)
- Blog Service: Port 3004 (NestJS v11.1.6)
- Social Service: Port 3005 (NestJS v11.1.6)
- File Service: Port 3006 (NestJS v11.1.6)
- Search Service: Port 3007 (NestJS v11.1.6)
- Admin Service: Port 3008 (NestJS v11.1.6)
- Chat Service: Port 3009 (NestJS v11.1.6)

#### 2.2.3 Data Layer

- PostgreSQL 16.4 (Main database)
- Redis 7.2.5 (Cache & Session)
- MeiliSearch 1.10.1 (Search engine)
- MinIO RELEASE.2025-08-06T01-26-25Z (File storage)

#### 2.2.4 Infrastructure

- Docker Compose
- Prometheus 2.54.0 (Monitoring)
- Grafana 11.2.0 (Visualization)
- RabbitMQ 3.13.2 (Message broker)

## 3. Domain-Driven Design Implementation

### 3.1 Bounded Contexts

Based on Domain-Driven Design principles, the system is divided into the following bounded contexts:

1. **User Management Context**
   - Handles user registration, authentication, and profile management
   - Services: User Service

2. **Location Information Context**
   - Manages map-based location information and related data
   - Services: Location Service

3. **Content Management Context**
   - Handles content creation, editing, and management
   - Services: Blog Service, File Service

4. **Version Control Context**
   - Tracks and manages content version history
   - Services: Version Control Service

5. **Community Context**
   - Manages community interactions and social features
   - Services: Social Service, Chat Service

6. **Administration Context**
   - Handles system administration and monitoring
   - Services: Admin Service

7. **Search Context**
   - Provides search functionality across the platform
   - Services: Search Service

### 3.2 Ubiquitous Language

The following terms have specific meanings within the Mappins domain:

- **Location**: A geographic point of interest with associated information
- **Pin**: A marker on the map representing a location
- **Content**: The information associated with a location, including text, images, and other media
- **Version**: A snapshot of content at a specific point in time
- **User**: A registered member of the platform
- **Community**: The collective group of users and their interactions

### 3.3 Entities and Value Objects

#### 3.3.1 User Entity

- userId (UUID)
- username (String)
- email (String)
- password (String, encrypted)
- profile (Profile value object)
- createdAt (DateTime)
- updatedAt (DateTime)

#### 3.3.2 Location Entity

- locationId (UUID)
- name (String)
- description (String)
- latitude (Double)
- longitude (Double)
- address (String)
- category (String)
- tags (List<String>)
- createdBy (UUID)
- createdAt (DateTime)
- updatedAt (DateTime)

#### 3.3.3 Content Entity

- contentId (UUID)
- locationId (UUID)
- title (String)
- body (String)
- media (List<Media>)
- versionId (UUID)
- createdAt (DateTime)
- updatedAt (DateTime)

#### 3.3.4 Version Entity

- versionId (UUID)
- contentId (UUID)
- versionNumber (Integer)
- changes (String)
- createdBy (UUID)
- createdAt (DateTime)

## 4. Microservices Design

### 4.1 User Service (Port 3001)

Responsible for user management functionality.

#### 4.1.1 APIs

- POST /api/users/register - Register a new user
- POST /api/users/login - Authenticate a user
- GET /api/users/{userId} - Get user profile
- PUT /api/users/{userId} - Update user profile
- DELETE /api/users/{userId} - Delete user account

#### 4.1.2 Data Model

```sql
CREATE TABLE users (
    user_id UUID PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4.2 Location Service (Port 3002)

Manages location information and map markers.

#### 4.2.1 APIs

- POST /api/locations - Create a new location
- GET /api/locations - Get locations (with filtering and pagination)
- GET /api/locations/{locationId} - Get a specific location
- PUT /api/locations/{locationId} - Update a location
- DELETE /api/locations/{locationId} - Delete a location

#### 4.2.2 Data Model

```sql
CREATE TABLE locations (
    location_id UUID PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    address VARCHAR(255),
    category VARCHAR(50),
    created_by UUID REFERENCES users(user_id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE location_tags (
    location_id UUID REFERENCES locations(location_id),
    tag VARCHAR(50),
    PRIMARY KEY (location_id, tag)
);
```

### 4.3 Version Control Service (Port 3003)

Tracks and manages content versions.

#### 4.3.1 APIs

- POST /api/versions - Create a new version
- GET /api/versions/{contentId} - Get version history for content
- GET /api/versions/{versionId} - Get a specific version
- POST /api/versions/{versionId}/revert - Revert to a specific version

#### 4.3.2 Data Model

```sql
CREATE TABLE versions (
    version_id UUID PRIMARY KEY,
    content_id UUID NOT NULL,
    version_number INTEGER NOT NULL,
    changes TEXT,
    created_by UUID REFERENCES users(user_id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_versions_content_id ON versions(content_id);
```

## 5. Database Design

### 5.1 PostgreSQL Schema

#### 5.1.1 Core Tables

The PostgreSQL database contains the following core tables:

1. **users** - User account information
2. **locations** - Location data and metadata
3. **location_tags** - Tags associated with locations
4. **contents** - Content associated with locations
5. **versions** - Version history of content
6. **media** - Media files associated with content
7. **comments** - User comments on locations
8. **ratings** - User ratings of locations
9. **followers** - User following relationships
10. **blogs** - Personal blog posts
11. **blog_tags** - Tags associated with blog posts

#### 5.1.2 Relationships

- Users can create multiple locations
- Locations can have multiple tags
- Locations can have multiple content versions
- Content can have multiple media files
- Users can comment on locations
- Users can rate locations
- Users can follow other users
- Users can create blog posts
- Blog posts can have multiple tags

### 5.2 Redis Usage

Redis is used for:

- Session storage
- Caching frequently accessed data
- Storing temporary tokens for password reset
- Rate limiting API requests

### 5.3 MeiliSearch Integration

MeiliSearch is used for:

- Full-text search of locations
- Search autocomplete functionality
- Filtering and faceted search

## 6. API Design

### 6.1 RESTful Principles

All APIs follow RESTful principles:

- Use HTTP methods appropriately (GET, POST, PUT, DELETE)
- Use plural nouns for resource names
- Use HTTP status codes appropriately
- Return JSON responses
- Use query parameters for filtering and pagination

### 6.2 Authentication

APIs use JWT (JSON Web Tokens) for authentication:

- Tokens are issued upon successful login
- Tokens must be included in the Authorization header for protected endpoints
- Tokens expire after 24 hours

### 6.3 Error Handling

APIs return standardized error responses:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  }
}
```

## 7. User Interface Design

### 7.1 Web Application

#### 7.1.1 Main Components

1. **Map View**
   - Interactive map displaying location pins
   - Clustering of nearby pins
   - Search and filter functionality

2. **Location Detail View**
   - Detailed information about a location
   - Content editor for updating information
   - Version history viewer
   - Comments section

3. **User Profile**
   - User information and statistics
   - Created locations
   - Activity feed

4. **Content Editor**
   - WYSIWYG Markdown editor
   - Media upload functionality
   - Preview mode

#### 7.1.2 Navigation Structure

- Home (Map view)
- Explore (Search and browse locations)
- Create (Add new location)
- Profile (User profile and settings)
- Blog (Personal blog posts)

### 7.2 Mobile Application

The mobile application follows the same design principles as the web application but optimized for smaller screens:

- Bottom navigation bar for main sections
- Simplified forms for content creation
- Touch-friendly map interactions
- Offline capability for viewing cached data

### 7.3 Desktop Application

The desktop application provides the full functionality of the web application in a native desktop environment:

- Multi-window support
- Keyboard shortcuts
- System tray integration
- Offline mode with synchronization

## 8. Security Design

### 8.1 Authentication and Authorization

- User registration with email verification
- Password encryption using bcrypt
- JWT-based session management
- Role-based access control (User, Moderator, Administrator)

### 8.2 Data Protection

- HTTPS encryption for all communications
- Database encryption for sensitive data
- Regular security audits
- Input validation and sanitization

### 8.3 API Security

- Rate limiting to prevent abuse
- CORS configuration
- API key management for third-party integrations
- Request validation and sanitization

## 9. Performance Considerations

### 9.1 Caching Strategy

- Redis caching for frequently accessed data
- Browser caching for static assets
- CDN for media files
- Database query result caching

### 9.2 Database Optimization

- Proper indexing of frequently queried columns
- Query optimization for complex operations
- Connection pooling
- Read replicas for high-traffic queries

### 9.3 Frontend Optimization

- Code splitting for faster initial loads
- Lazy loading of non-critical components
- Image optimization and compression
- Efficient state management

## 10. Deployment Architecture

### 10.1 Docker Compose Setup

The development environment is containerized using Docker Compose with the following services:

- Backend services (one container per microservice)
- PostgreSQL database
- Redis cache
- MeiliSearch engine
- MinIO file storage
- RabbitMQ message broker
- Nginx API gateway

### 10.2 Environment Configuration

Environment-specific configurations are managed through:

- .env files for simple key-value pairs
- YAML configuration files for complex settings
- Docker environment variables for containerized deployments

### 10.3 Monitoring and Logging

- Prometheus for metrics collection
- Grafana for visualization
- Structured logging with appropriate log levels
- Centralized log aggregation

## 11. Testing Strategy

### 11.1 Unit Testing

- Each microservice has comprehensive unit tests
- Test coverage target of 80% or higher
- Mocking of external dependencies

### 11.2 Integration Testing

- Testing of API endpoints
- Database integration tests
- Service-to-service communication tests

### 11.3 End-to-End Testing

- Automated browser tests for web interface
- Mobile device testing
- Performance and load testing

### 11.4 Behavior-Driven Development Tests

- Feature files written in Gherkin syntax
- Automated test execution using testing frameworks
- Regular review and update of behavior specifications

## 12. Future Scalability Considerations

### 12.1 Horizontal Scaling

- Stateless microservices for easy scaling
- Database sharding for large datasets
- Load balancing for high availability

### 12.2 Cloud Migration

- Kubernetes orchestration for container management
- Cloud-native services for database and storage
- Auto-scaling based on demand

### 12.3 Performance Optimization

- Asynchronous processing for heavy operations
- Caching strategies for frequently accessed data
- Database optimization for complex queries
