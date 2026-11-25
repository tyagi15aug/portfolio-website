import type { ProjectEntry } from '../types';

// `url`: a live, iframe-able deployed app — ProjectCard renders "Launch Demo"
// (opens DemoModal). `pageHref`: no live app to embed (a packaged tool,
// library, or theme) — renders "View Project" linking to this site's own
// page for it instead. Leave both unset for a planned/unbuilt project.
export const projects: ProjectEntry[] = [
  {
    id: 'cloudlab',
    name: 'CloudLab',
    status: 'live',
    description:
      'An AWS-console-style cloud control plane for provisioning and debugging LocalStack-backed infrastructure — provider abstraction, failure injection, request tracing, and a companion CLI, backed by unit, integration, and E2E tests in CI.',
    tags: ['React', 'TypeScript', 'FastAPI', 'LocalStack', 'Docker', 'Playwright'],
    url: 'https://cloudlab-ui.onrender.com'
  },
  {
    id: 'gluconimbus',
    name: 'GlucoNimbus',
    status: 'live',
    description:
      'A real-time CGM data platform that replays research glucose data through an event-driven pipeline — queue-decoupled ingestion, idempotent processing, and a live Next.js dashboard. Engineering demonstration only, not a medical device.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'SQS', 'Turborepo'],
    url: 'https://gluconimbus-web.onrender.com'
  },
  {
    id: 'phosphor-terminal-theme',
    name: 'Phosphor Terminal',
    status: 'live',
    description:
      'A monochrome green CRT-terminal color theme for VS Code — every color a shade of green, syntax told apart by brightness, italic, and bold. Published to the VS Code Marketplace.',
    tags: ['VS Code', 'Theme Design', 'Node.js', 'Color Systems'],
    pageHref: '/phosphor.html',
  },
  {
    id: 'system-architecture-builder',
    name: 'System Architecture Builder',
    status: 'planned',
    description:
      'An interactive tool for constructing and inspecting system architecture diagrams — components, relationships, and a structured model built for validation and export, not just boxes on a canvas.',
    tags: ['React', 'TypeScript'],
  },
  {
    id: 'ai-ci-analyzer',
    name: 'AI CI Analyzer',
    status: 'planned',
    description:
      'A standalone AI agent that ingests CI artifacts — logs, test reports, screenshots — from the other projects and produces evidence-backed, confidence-scored root-cause analysis of failures.',
    tags: ['LLM Agents', 'CI/CD'],
  },
];
