# Local Demo — Shared Requestly API Project

Shared API collections for the team, kept as a Requestly **Local Project**
and versioned in Git.

Repo: https://github.com/niteshv-arch/Requestly-local-collab-demo

## What's inside

| Collection | Purpose |
|---|---|
| Auth Suite | Authentication flows (tokens, login) |
| DummyJSON — Explore Re... | DummyJSON sample REST APIs |
| GraphQL Rick n Morty | GraphQL query examples |
| HackerNews API | HackerNews REST API |
| MQTT pub sub | MQTT publish/subscribe examples |
| gRPC Product Service | gRPC service examples |

Environments: **DummyJSON** (`DummyJSON.json`) and **Global** (`__global.json`).

## Prerequisites
- Requestly **Desktop** app (Git works only in the desktop app)
- `git` installed on your machine
- Access to this GitHub repo 

## 1. Clone and open in Requestly
1. In Requestly, click the project name (top left), then **Local projects**,
   then **Add project**, then **Clone from Git**.
2. Paste `https://github.com/niteshv-arch/Requestly-local-collab-demo.git`
   (or use **Browse my GitHub repos**).
3. Click **Choose…** to pick a destination folder, then **Clone**.
   Keep the window open while it says "Cloning…".
4. Requestly finds `__requestly.json` and opens the project.

For HTTPS, add your token under **Settings → Git Providers**.

## 2. Set up secrets
Real credentials are **never** committed. Requests use `{{vault:<key>}}`.

Open **Vault** (app footer), then **Add Secret**, and create these keys with your own values:

| Vault key | What it is | Where to get it |
|---|---|---|
| `<key_name>` | <description> | <link / owner> |

Environment variables with the value `<set-locally>` are placeholders. Put
your own value in the **current value** and leave the initial value unchanged.

## 3. Get updates
**Git** panel, then **Fetch**, then **Pull**. Commit or stash local edits first,
because Requestly won't pull over uncommitted changes.

## 4. Contribute changes
1. Pull the latest `main`.
2. Click the branch name in the bottom status bar and create
   `feature/<short-description>` (no spaces).
3. Edit requests, then go to **CHANGES**, stage, write a commit message,
   and click **Commit changes**.
4. Click **Push**, then open a **Pull Request** into `main` on GitHub.
5. Before committing, check the diff for tokens, passwords or cookies.

## 5. Merge conflicts
If a pull conflicts, the Git panel switches to **Resolve conflicts**:
- For each block, choose **Accept Current** (yours), **Accept Incoming**
  (theirs) or **Accept Both**. Be careful: **Accept Both** can break JSON.
- Click **Resolve file** on each file, then **Resolve & Commit**, then **Push**.
- If it gets messy, click **Abort merge** and ask for help.

## Rules
- Never commit real credentials.
- No direct pushes to `main`. Use Pull Requests.
- Adding a new secret? Add its Vault key to the table above in the same PR.
