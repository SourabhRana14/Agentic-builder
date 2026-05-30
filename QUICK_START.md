# Quick Start Guide 🚀

## For New Users

### 1. Prerequisites
- Node.js v18+ installed
- Git installed (optional, for version control)

### 2. Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 3. Open in Browser
```
http://localhost:5173
```

## Using the Application

### Navigate to Microservices
- The app opens with the Microservices panel
- Browse services by category: Build, Configure, Operate, Admin

### Create Your First Agent

1. **Click on "Agent Studio"** in the microservices list
2. **Click "Create New Agent"** button
3. **Drag nodes** from the left sidebar to the canvas
4. **Connect nodes** by dragging from one node's output to another's input
5. **Configure nodes** by clicking on them (properties panel opens on right)
6. **Save** your workflow

### Essential Nodes to Start

**Minimum viable agent:**
- **N05 Router** - Entry point and routing logic
- **N02 LLM Manager** - Language model configuration
- **N01 Orchestrator** - Main coordination logic

**Recommended additions:**
- **N09 Guardrails** - Safety and compliance checks
- **N03 RAG Knowledge** - Document retrieval
- **N04 Tools** - API integrations
- **N08 Memory** - Conversation context

### Workflow Validation

Watch the validation status in the top-right:
- 🟢 **Ready** - All required nodes configured
- 🟡 **Partial** - Some warnings, but deployable
- 🔴 **Blocked** - Missing required configuration

### Keyboard Shortcuts

- **Delete/Backspace** - Delete selected node
- **Ctrl/Cmd + Z** - Undo (browser default)
- **Mouse wheel** - Zoom in/out on canvas
- **Space + Drag** - Pan canvas

## Exploring Other Services

### Try Agent
Test your agent with sample conversations

### Models
Configure LLM providers (OpenAI, Anthropic, etc.)

### Tools
Import APIs and connect external services

### Knowledge
Upload documents for RAG retrieval

### Memory
Configure conversation history storage

## Need Help?

- Check `README.md` for detailed documentation
- See `CONTRIBUTING.md` for development guidelines
- Open an issue on GitHub for bugs or questions

---

**Happy Building! 🎉**
