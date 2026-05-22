# Deployment Instructions for Render

To host this website on Render, follow these steps:

### 1. Create a PostgreSQL Database on Render
1.  Log in to [Render.com](https://dashboard.render.com/).
2.  Click **New +** and select **PostgreSQL**.
3.  Give it a name (e.g., `khenas-db`).
4.  Once created, copy the **Internal Database URL** (or External if connecting from local).
5.  Go to the **Connect** tab, click **PSQL Command**, and run the content of `init.sql` to create your tables.

### 2. Create a Web Service on Render
1.  Click **New +** and select **Web Service**.
2.  Connect your GitHub repository.
3.  **Environment Settings**:
    *   **Runtime**: Node
    *   **Build Command**: `npm install`
    *   **Start Command**: `node server.js`
4.  **Environment Variables**:
    *   `DATABASE_URL`: Paste your PostgreSQL connection string here.
    *   `ADMIN_PASSWORD`: Set your admin dashboard password.
    *   `PORT`: `3000`

### 3. Persistent Disk (Recommended)
Because Render's free tier files are temporary, your uploaded images will disappear if the server restarts. To keep images:
1.  Go to your Web Service's **Disk** tab.
2.  Add a disk (e.g., 1GB).
3.  Set **Mount Path** to `/opt/render/project/src/uploads`.
4.  Update the code path if necessary to match the disk mount.

---

### Alternative for Images:
If you don't want to pay for a disk, you should use **Cloudinary** or **AWS S3** for image storage instead of local `uploads/`. Let me know if you'd like to set that up!
