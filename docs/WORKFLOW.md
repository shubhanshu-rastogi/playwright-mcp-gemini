# Developer & CI/CD Workflow Guide

This document captures the entire lifecycle architecture of this automation framework, bridging our local AI tooling with our CI/CD Jenkins mechanisms.

---

## 1. Local Agentic Development Flow
To create or update testing scenarios on your local machine, leverage the MCP layer:

1. **Start the MCP Application Interface**:
   ```bash
   npm run mcp:start 
   ```
2. **Execute Planner Agent (Exploration)**: 
   Let the system generate new Markdown topology documents in `docs/ai-plans/` based on current app layouts.
   ```bash
   npm run agent:planner
   ```
3. **Execute Generator Agent (Code Writing)**:
   Transpile the plans down into code abstractions native to our `.feature` files and `Page Object Models`.
   ```bash
   npm run agent:generator
   ```
4. **Local Execution & Report Generation**:
   Test the suites via tags. The `test:all` script automatically invokes `npx bddgen` to stitch the framework together and outputs standard native metrics.
   ```bash
   npm run test:all
   npm run report:serve
   ```

---

## 2. Jenkins CI/CD Orchestration Layer
When changes are pushed to SCM, Jenkins automatically picks up execution via our custom `Jenkinsfile`.

### **Pipeline Execution Mechanics**
* **Containerized Runner**: Operates strictly within `mcr.microsoft.com/playwright` docker nodes to ensure correct webkit/chromium dependencies.
* **Stage Tag Ingestion**: Runs selectively against the chosen `TEST_TAGS` parameter directly.
* **Always Publish Results**: Regardless of test state, everything terminates passing through the `allure` publisher.

---

## 3. Gemini AI Diagnostic Layer (CI) 🤖 
When a test fails in Jenkins during the `Execute Playwright BDD Suite` stage, an automated diagnostic protocol activates:

1. **Log Interception**: Standard execution stdout and trace stacks are intercepted dynamically using Unix `tee`, forming `playwright-tests.log`.
2. **Context Passing**: Jenkins dynamically detects the `UNSTABLE/FAILURE` state and isolates a dedicated step invoking the `gemini` CLI.
3. **Artifact Stacking**: The AI extracts root causes, categorizes flakiness, structural changes (DOM drift), or network gaps and outputs them to `ai-failure-summary.md`.

You can view `ai-failure-summary.md` on the root of your Jenkins build page as an Artifact attached to the run so you do not need to hunt through thousands of lines of raw logs manually!
