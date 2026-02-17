# Incubation Portal Backend

FastAPI + MongoDB backend for profile management.

## Setup

1. **Install Dependencies**:
   ```bash
   pip install fastapi uvicorn motor pydantic-settings python-dotenv
   ```

2. **MongoDB**:
   Ensure MongoDB is running locally at `mongodb://localhost:27017`.

3. **Run Application**:
   ```bash
   cd backend
   uvicorn main:app --reload
   ```

## API Endpoints

- `GET /profile/{user_id}`: Fetch profile data.
- `POST /profile/?user_id={user_id}`: Create/Submit profile.
- `POST /profile/draft?user_id={user_id}`: Save as draft.
- `GET /profile/domains`: Fetch domain configurations.
