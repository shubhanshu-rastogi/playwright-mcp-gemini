# Playwright BDD + MCP Agents Framework

Welcome to the Playwright Typescript BDD Test automation suite configured with cutting edge Model Context Protocol (MCP) tooling. This repository is architected with a modular Page Object Model and exposes integrations for AI-Native orchestration.

## 🚀 Setup

Ensure you have NPM installed.
```bash
npm install
npm run agents:init
```

## 🤖 Developer/QA AI Workflow
This framework is designed for a hybrid manual/AI execution loop. Follow these steps to generate and run modern autonomous tests against your target web application.

1. **Start MCP server:** 
   Execute the background MCP server which bridges access between the application URL and the agents.
   ```bash
   npm run mcp:start
   ```
2. **Run Planner:** 
   Have the AI explore the DOM and produce test plans.
   ```bash
   npm run agent:planner
   ```
3. **Run Generator:** 
   Materialize the AI Test plans into actual feature suites based on existing POM components.
   ```bash
   npm run agent:generator
   ```
4. **Run Tests locally:** 
   Execute your suite natively via Playwright.
   ```bash
   npm run test:ui
   npm run test:api
   npm run test:all
   ```
5. **Heal upon Failures:** 
   If DOM changes break tests, execute the healer to generate patch concepts automatically based off the stack traces!
   ```bash
   npm run test:healed
   ```
6. **Review and Commit:** 
   Inspect the newly generated tests and `docs/ai-fixes/` outputs, review code, and commit via git!
