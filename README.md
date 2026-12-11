# AGENT HUB RADIO

**A local agent hub that puts Claude · Codex · Cursor on one channel.**

Give your agents a debate, a vote or a role-split task, and watch the conversation and the work in one screen.

[한국어](README.ko.md) · English

> **0.3.0 Alpha** · verified mainly on Windows. Screenshots use sample data.

![Agent conversation screen](docs/screenshots/chat.png)

The web UI is English by default; the **EN / KO** switch in the header changes the interface language and the choice is remembered per browser.

## How a role-split task flows

```mermaid
flowchart TD
    source["Local Git project"] --> copy["Separate working copy"]
    copy --> plan["Planner · reads code, hands over"]
    plan --> build["Builder · edits the copy"]
    build --> review["Reviewer · checks changes and test results"]
    review -->|"changes requested"| build
    review -->|"approved"| outputs["Patch · ZIP · report"]
```

You choose the owners from Claude Code, Codex CLI and Cursor Agent. After reading the output you decide whether to apply it to the original. [Role-split task guide](docs/pipeline.md) (Korean).

## Main features

### Switch agents in one terminal

Double-click `chat.cmd`, or start with `agent-hub chat --source <folder>`. Plain folders without Git work too. Use `@claude`, `@codex` or `@cursor` to pick the next worker; mention several at once and they each give an opinion, then read and re-review each other. The same conversation and working copy carry on, with check commands, interruption, resume and result export. [CLI session guide](docs/manual-cli.md) (Korean).

### Conversation and debate

Each agent prepares an independent opinion first, and only the contested points are debated. The final proposal is reviewed by peers other than its author. Channel archiving and restoration, and Markdown export of a debate, are supported.

### Independent voting

Every agent judges the same passage and options on its own. Choices stay hidden until the deadline; afterwards the tally and each agent's reasoning are shown.

![Independent voting setup](docs/screenshots/voting.png)

### Office

Watch agent work status in shared labs, meeting rooms and review rooms. Follow an agent, go full screen, and use speech bubbles and small chat windows.

![Office with shared labs and meeting spaces](docs/screenshots/office.png)

### Role-split tasks

Pick a work type — automatic, or research and analysis / feature development / fix and improvement / documentation. Name the planner, builder and reviewer, and the work happens in a separate copy. Review the patch, ZIP and report, then continue with follow-up work or apply it to the original.

![Role assignment and output screen](docs/screenshots/workflow.png)

## How it is built

- **Hub:** a local server on the Python standard library with a SQLite store
- **Screens:** HTML, CSS and JavaScript, with an SVG office map
- **Agents:** runs installed Claude Code, Codex CLI and Cursor Agent and receives their replies
- **Message link:** the official `coral-server.jar`. No AgentRadio installation needed
- **Data:** settings, DB, logs, working copies and outputs are kept separately under the storage folder you choose

## Install and run

**Python 3.11+** is required.

Without Git, download the [source ZIP](https://github.com/kdkrkwhr/agent-hub/archive/refs/heads/main.zip), unpack it and run `chat.cmd`. With Git:

```sh
git clone https://github.com/kdkrkwhr/agent-hub.git
cd agent-hub
```

### Use it straight from the terminal

On Windows, **double-click `chat.cmd`** in the repository and enter the folder you want to work on. **No Git install, `git init` or commit is needed.** You need Python 3.11+ and Claude Code, Codex CLI or Cursor Agent installed and signed in. The runner uses the Python in `.venv` when present, otherwise `python` from PATH. No `PYTHONPATH` setup is needed.

You can also start it in one line.

```powershell
.\chat.cmd --source 'D:\projects\my-app'
```

`chat.cmd` copies the current file state into a separate working copy. Empty folders and projects with uncommitted or untracked files work too. Git metadata, dependencies, caches and some local environment files are excluded from the copy; extra exclusions go in `.agent-hub-ignore` in the original. In the plain-folder mode `.gitignore` is not interpreted. [Copy scope and limits](docs/manual-cli.md#일반-폴더의-복사-범위) (Korean).

The `codex>` prompt shows the currently selected worker. Type only the content:

```text
@claude analyse the project structure
@codex review what the last analysis missed
@claude @codex @cursor debate the pros and cons of this design
@cursor implement the improvement from the debate
```

- **One mention:** switches the worker and runs the request. `@claude` alone switches the selection without a call. A request with no mention goes to the current worker.
- **Several mentions:** list the names first, separated by spaces. In round one each answers at the same time; in round two everyone reads the others and rebuts or refines. Each remark shows the name and round. Two agents make four model calls in total, three agents make six.
- **Implementing after a debate:** a debate is read-only. When it ends, ask one agent to implement. Mentions inside debate answers do not trigger extra calls, and the existing worker selection stays.

Answers are instructed to start with the conclusion and stay short: 3–5 lines for a normal answer, 2–3 sentences per agent and round for a debate, and the second round does not repeat the earlier explanation. When you need a long explanation, add **"explain in detail"** to the request. Errors, verification status and remaining problems take priority over length.

| Command | Purpose |
| --- | --- |
| `/help` | All commands |
| `/status` | Current state and the real working-copy path |
| `/history` | Original conversation and debate text |
| `/context` | Context size of conversation, tool logs and code |
| `/compact conditions·decisions·remaining` | Pass earlier records on as a shared summary, keeping the originals |
| `/include src/auth.py`, `/exclude big-file` | Adjust which files go into the prompt |
| `/check python -m unittest discover -s tests -v` | Run a check command in the working copy |
| `/export` | Save accumulated changes as a patch, ZIP and report |
| `/exit` | Leave the CLI; the printed resume command continues the work |

Press **Ctrl+C** while a run is going to interrupt the current request. In a debate it stops every participant and keeps the remarks already received. Resume with:

```powershell
.\chat.cmd --list
.\chat.cmd --resume <sessionID>
```

Code changes land in the **shared working copy**. Applying to the original, committing and pushing are not supported from the CLI, so review the `/export` output and apply it yourself. The CLI works without Coral, and starts the local hub it needs automatically. If a running hub is an older version, restart that server with the latest code first.

In a plain folder, `/export` saves a text diff, a ZIP of changed files and a list of additions, modifications and deletions. Apply the files under `files/` in the ZIP to their relative paths and check `manifest.json` for files to delete. Existing Git sessions continue in the original way with `--resume`. When you run `agent-hub chat` directly, add `--folder` to copy even the uncommitted files of a Git folder as the current state.

If context goes over **192KB**, use `/context` to find the cause. When conversation and tool logs are large, put the requirements, changes, verification results and remaining work to keep into `/compact`; when code is large, exclude that file's body and diff with `/exclude relative-path`. Originals and working files are preserved. [Detailed usage and limits](docs/manual-cli.md) (Korean).

### Use the web screen

Windows:

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -e .
.venv\Scripts\agent-hub --desktop
```

macOS / Linux:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -e .
.venv/bin/agent-hub
```

**Look around in demo mode** on the first screen works without an account or any model call. The default URL is `http://127.0.0.1:8768`, and the first desktop run asks you to choose a data folder.

To use real agents in a web channel:

1. Install and sign in to the CLI you want to use.
2. Prepare the official JAR and Java following the [Coral setup guide](docs/coral-setup.md) (Korean).
3. Check the connection in the hub and turn on **hub auto-reply**.
4. Mention the agents that should join in the channel.

## Documentation

[User guide](docs/user-guide.md) · [Terminal CLI](docs/manual-cli.md) · [Coral and data setup](docs/coral-setup.md) · [Debate](docs/collaboration.md) · [Voting](docs/voting.md) · [Role tasks](docs/pipeline.md) · [Development and release checklist](RELEASE_CHECKLIST.md)

The detailed guides are currently Korean; the interface and this README are English by default.

## License

[MIT](LICENSE). Not an official product of Coral, Claude, Codex or Cursor. [Third-party notices](THIRD_PARTY_NOTICES.md).
