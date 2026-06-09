# @n8n-dev/n8n-nodes-amazonaws-frauddetector

![amazonaws-frauddetector Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-frauddetector.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-frauddetector)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-frauddetector API integrations by hand.**

Every time you connect n8n to amazonaws-frauddetector, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-frauddetector took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-frauddetector
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-frauddetector`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-frauddetector API** → paste your API key
3. Drag the **amazonaws-frauddetector** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (73 operations)</summary>

- Post Batch Create Variable
- Post Batch Get Variable
- Post Cancel Batch Import Job
- Post Cancel Batch Prediction Job
- Post Create Batch Import Job
- Post Create Batch Prediction Job
- Post Create Detector Version
- Post Create List
- Post Create Model
- Post Create Model Version
- Post Create Rule
- Post Create Variable
- Post Delete Batch Import Job
- Post Delete Batch Prediction Job
- Post Delete Detector
- Post Delete Detector Version
- Post Delete Entity Type
- Post Delete Event
- Post Delete Event Type
- Post Delete Events By Event Type
- Post Delete External Model
- Post Delete Label
- Post Delete List
- Post Delete Model
- Post Delete Model Version
- Post Delete Outcome
- Post Delete Rule
- Post Delete Variable
- Post Describe Detector
- Post Describe Model Versions
- Post Get Batch Import Jobs
- Post Get Batch Prediction Jobs
- Post Get Delete Events By Event Type Status
- Post Get Detector Version
- Post Get Detectors
- Post Get Entity Types
- Post Get Event
- Post Get Event Prediction
- Post Get Event Prediction Metadata
- Post Get Event Types
- Post Get External Models
- Post Get KMS Encryption Key
- Post Get Labels
- Post Get List Elements
- Post Get Lists Metadata
- Post Get Model Version
- Post Get Models
- Post Get Outcomes
- Post Get Rules
- Post Get Variables
- Post List Event Predictions
- Post List Tags For Resource
- Post Put Detector
- Post Put Entity Type
- Post Put Event Type
- Post Put External Model
- Post Put KMS Encryption Key
- Post Put Label
- Post Put Outcome
- Post Send Event
- Post Tag Resource
- Post Untag Resource
- Post Update Detector Version
- Post Update Detector Version Metadata
- Post Update Detector Version Status
- Post Update Event Label
- Post Update List
- Post Update Model
- Post Update Model Version
- Post Update Model Version Status
- Post Update Rule Metadata
- Post Update Rule Version
- Post Update Variable

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-frauddetector docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-frauddetector OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-frauddetector** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-frauddetector API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
