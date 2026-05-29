# tamhonvotri App Policy Hub

This repository contains the Privacy Policy, Terms & Conditions, and Customer Support pages for macOS and iOS apps developed by **tamhonvotri** (specifically pre-configured for **MemoryGraph**).

The pages are designed with premium visual styling (glassmorphism, dark/light themes, fully responsive layout) to provide a polished impression for both your users and Apple App Store review teams.

---

## How to Deploy to GitHub Pages

GitHub Pages provides free static website hosting. Follow these steps to put this website online:

### Step 1: Create a GitHub Repository
1. Log in to your GitHub account.
2. Create a new repository named `tamhonvotri-policy`.
3. Keep it **Public** (required for free GitHub Pages).
4. Do **NOT** initialize it with a README, `.gitignore`, or License (these are already configured in this local directory).

### Step 2: Push Your Local Code to GitHub
Open your terminal in this project directory (`/Users/tamhonvotri/PycharmProjects/tamhonvotri-policy`) and run the following commands:

```bash
# Add all files to staging
git add .

# Create the initial commit
git commit -m "feat: initial release of policy hub"

# Rename default branch to main (if not already main)
git branch -M main

# Add the remote URL (replace <your-username> with your actual GitHub username)
git remote add origin https://github.com/<your-username>/tamhonvotri-policy.git

# Push the code to GitHub
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub.
2. Click on the **Settings** tab (the gear icon).
3. On the left sidebar, click on **Pages** (under the "Code and automation" section).
4. Under **Build and deployment**:
   - **Source**: Select `Deploy from a branch`.
   - **Branch**: Select `main` (or the branch you pushed to) and the folder `/ (root)`.
5. Click **Save**.

### Step 4: Access Your Public URLs
Within a minute, GitHub will deploy your pages. The main site will be available at:
`https://<your-username>.github.io/tamhonvotri-policy/`

You can use this URL for your App Store submissions:
*   **Privacy Policy URL:** `https://<your-username>.github.io/tamhonvotri-policy/#privacy` (or just navigate to the page)
*   **Terms and Conditions URL:** `https://<your-username>.github.io/tamhonvotri-policy/#terms`
*   **Support/Marketing URL:** `https://<your-username>.github.io/tamhonvotri-policy/#support`

---

## Customizing the Content
*   **App Name & Brand:** Change `MemoryGraph` and `tamhonvotri` in `index.html` to reflect any other apps.
*   **Emails:** Update the support and feedback email links in the Support tab (under `<article id="support-tab">`) in `index.html` from `support@tamhonvotri.com` to your operational address.
