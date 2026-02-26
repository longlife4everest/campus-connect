# Campus Connect Deployment Guide

This guide covers deployment to Vercel and final setup steps.

## Prerequisites

1.  A GitHub, GitLab, or Bitbucket account.
2.  A [Vercel](https://vercel.com/) account.
3.  Your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4.  Your Google OAuth Client ID and Secret (from Google Cloud Console).

## 1. Push to GitHub

First, initialize a git repository and push your code to GitHub (or your preferred Git provider).

```bash
git init
git add .
git commit -m "Initial commit - Campus Connect"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## 2. Deploy to Vercel

1.  Log in to your Vercel dashboard.
2.  Click **"Add New..." > "Project"**.
3.  Import your GitHub repository.
4.  In the "Configure Project" step, open the **Environment Variables** section.
5.  Add the following variables:
    *   `NEXT_PUBLIC_SUPABASE_URL`: (Your Supabase project URL)
    *   `NEXT_PUBLIC_SUPABASE_ANON_KEY`: (Your Supabase anon key)
6.  Click **Deploy**.
7.  Once deployed, Vercel will give you a domain (e.g., `https://campus-connect.vercel.app`).

## 3. Configure Supabase Redirects

You must tell Supabase Auth that your new Vercel domain is a valid redirect destination.

1.  Go to your Supabase Dashboard.
2.  Navigate to **Authentication > URL Configuration**.
3.  Update the **Site URL** to your Vercel production URL (e.g., `https://campus-connect.vercel.app`).
4.  Under **Redirect URLs**, add the callback route for your Vercel domain:
    *   `https://campus-connect.vercel.app/auth/callback`
    *   (Keep `http://localhost:3000/auth/callback` here as well if you still want to test locally).

## 4. Google OAuth Configuration (Production)

You need to update your Google Cloud Console credentials to accept the Vercel domain.

1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  Navigate to **APIs & Services > Credentials**.
3.  Edit your existing OAuth 2.0 Client ID for this project.
4.  Under **Authorized JavaScript origins**, add your Vercel URL:
    *   `https://campus-connect.vercel.app`
5.  Under **Authorized redirect URIs**, add the Supabase Auth callback URI (this usually remains the same as it points to `https://<YOUR-SUPABASE-ID>.supabase.co/auth/v1/callback`).
6.  Save changes.

## 5. Testing

1.  Navigate to your Vercel URL.
2.  Attempt to log in with Google.
3.  Complete the Profile Onboarding and Avatar setup.
4.  Test posting to the Feed.
5.  Your app is now live!
