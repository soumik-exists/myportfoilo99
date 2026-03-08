# Soumik Poddar - Professional Portfolio

This is a high-end, dynamic portfolio website built for **Soumik Poddar**, a Graphic Designer & Visual Artist.

## 🚀 Features Implemented

1.  **Dynamic Content Management**: A full-featured Admin Panel to manage projects, services, reviews, and site settings.
2.  **Behance Integration**: Pre-loaded with Soumik's real project data and personal details from his Behance profile.
3.  **Interactive Services**: Clicking on a service (e.g., Logo Design) automatically filters and scrolls to the relevant projects.
4.  **Project Filtering**: A smooth filtering system in the "Selected Works" section.
5.  **Backup & Restore System**: 
    *   **Export Backup**: Download all site data (projects, settings, etc.) as a `.json` file.
    *   **Import Backup**: Restore the entire site instantly by uploading the backup file.
    *   *Essential for free hosting like Render/Koyeb where SQLite files might reset.*
6.  **Admin Settings**:
    *   Custom Site Logo URL support.
    *   Editable Site Name, Tagline, Bio, and Social Links.
    *   Theme and Font configurations.
7.  **Contact System**: Integrated contact form for client inquiries.

## 🛠 Tech Stack

*   **Frontend**: React, Vite, Tailwind CSS, Motion (Framer Motion), Lucide Icons.
*   **Backend**: Node.js, Express.
*   **Database**: SQLite (Local file-based).
*   **Authentication**: JWT-based secure login for the Admin Panel.

## 📦 Deployment Guide (Render.com)

1.  **GitHub**: Push this code to a private/public GitHub repository.
2.  **Create Web Service**: On Render, select "New > Web Service" and connect your repo.
3.  **Settings**:
    *   **Runtime**: `Node`
    *   **Build Command**: `npm run build`
    *   **Start Command**: `node server.ts`
4.  **Environment Variables**:
    *   `ADMIN_PASSWORD`: Set your desired admin password.
    *   `JWT_SECRET`: Set a random long string for security.
    *   `PORT`: `3000` (Render handles this automatically usually).

## ⚠️ Maintenance Note

Since this app uses a local SQLite database, **always download a backup from the Admin Settings after making changes**. If you deploy to a free service that doesn't persist files, you can simply use the "Import Backup" button to restore your work in seconds.

---
*Created with care for Soumik Poddar.*
