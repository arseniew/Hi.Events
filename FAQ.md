# How to Run Hi.Events Again

If you have restarted your computer or need to run the application again, follow these steps:

1. Open your terminal.
2. Navigate to the `docker/all-in-one` directory where the docker compose file is located:
   ```bash
   cd ~/Projects/wydarzenia/Hi.Events/docker/all-in-one
   ```
3. Run the application in detached mode using docker-compose:
   ```bash
   docker compose up -d
   ```
4. Once the containers are up and running, open your web browser and go to:
   ```
   http://localhost:8123
   ```

*(Note: If you need to stop the application later, you can run `docker compose down` inside that same directory).*

### Applying Local Code Changes

The `all-in-one` Docker setup builds a complete image and copies your code inside during the build process. It does NOT automatically hot-reload local changes.

If you modify the frontend or backend code, you must rebuild the image using:
   ```bash
   docker compose up -d --build
   ```
This forces Docker to re-run the `Dockerfile.all-in-one` steps, re-install dependencies, and bundle the frontend assets before starting the containers again.

## Using Hot-Reloading for Active Development

If you are actively developing and want changes to reflect immediately (hot-reloading) without rebuilding the Docker image every time, you should use the development Docker setup instead of `all-in-one`.

1. **Stop the `all-in-one` container** if it's running, to free up ports:
   ```bash
   cd ~/Projects/wydarzenia/Hi.Events/docker/all-in-one
   docker compose down
   ```
2. **Navigate to the development directory**:
   ```bash
   cd ~/Projects/wydarzenia/Hi.Events/docker/development
   ```
3. **Start the development environment**:
   ```bash
   ./start-dev.sh
   ```

*(Note: See `docker/development/README.md` for full details, macOS/Linux vs Windows instructions, etc. The development environment mounts your local folders directly into the containers, so any changes to the code are picked up instantly).*

## How to Log In as an Administrator

To access the Admin dashboard, you need to elevate a regular user account to a `SUPERADMIN`.

1. Go to `http://localhost:8123/auth/register` and create a normal account.
2. Open your terminal and navigate to the docker directory:
   ```bash
   cd ~/Projects/wydarzenia/Hi.Events/docker/all-in-one
   ```
3. Run the following command to grant the first user (User ID: 1) the SUPERADMIN role:
   ```bash
   docker compose exec all-in-one php artisan user:make-superadmin 1
   ```
   *(If your user ID is different, replace `1` with your actual user ID)*
4. The command will ask you to confirm. Type `yes` and hit Enter.

Once completed, you will see a new **Admin** section in your application menu, or you can navigate directly to `http://localhost:8123/admin`.
