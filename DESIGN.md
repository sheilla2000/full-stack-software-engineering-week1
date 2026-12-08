# Communities App - Design Document

## 1. User Stories
- As a user, I want to view all communities so I can discover groups to join.
- As a user, I want to search communities by name so I can find one quickly.
- As a user, I want to view one community by ID so I can see its details.
- As a user, I want to create a new community so I can start my own group.
- As an admin, I want to manage communities so the platform stays clean.

## 2. Roles
- **User (Level 1):** Can view all communities, search, view one community, create a community.
- **Admin (Level 2):** Can do everything a User can, plus delete / manage communities.

## 3. Entities (6)
1. User - id, name, email
2. Community - id, name, description, type, createdAt
3. Post - id, communityId, authorId, content
4. Comment - id, postId, authorId, content
5. Membership - id, userId, communityId, role
6. Category - id, name

## 4. API Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /communities | Get all communities, optional ?search= |
| GET | /communities/:id | Get one community by ID, 404 if not found |
| POST | /communities | Create a new community |
