<?php
// AI Marketing Executive question bank. Uses the Digital Marketing multiple-choice pool plus its own
// AI-focused questions and practical tasks. Answer keys live only on the server; loaded by assessment-bank.php.
if (!defined('NX_ASSESS')) { http_response_code(404); exit; }

$dm = require __DIR__ . '/assess-digital-marketing.php';

return [
  'label' => 'AI Marketing Executive',
  'blurb' => 'AI content engines, marketing automation, AI agents and campaign results.',
  'levels' => [
    'executive' => ['minutes' => 50, 'core' => 10, 'adv' => 10],
  ],
  'grader' => 'a marketing director at an AI company hiring an AI Marketing Executive. The role runs AI-powered content production, marketing automation (n8n, Make, Zapier, CRM, WhatsApp), AI agents and paid campaigns, and must show measurable results. You value hands-on AI tool depth (ChatGPT, Claude, custom GPTs/Projects, Codex/Claude Code, AI image and video), sound automation design with structured LLM output and human review, and commercial judgement',
  'dims' => ['AI fluency', 'Automation', 'Campaign results'],

  'mcq' => array_merge($dm['mcq'], [
    ['id' => 'm01', 'lvl' => 'adv', 'q' => 'You want ChatGPT or Claude to write posts in your brand voice every week without re-explaining. What is the strongest setup?',
      'o' => ['a' => 'Paste the brand guide and examples into each new chat before asking for posts', 'b' => 'A Custom GPT or Claude Project with the brand guide and best past posts', 'c' => 'Ask it to "sound like us" and edit the posts by hand until they match', 'd' => 'Use a different AI tool each week and keep whichever sounds most on-brand'], 'a' => 'b'],
    ['id' => 'm02', 'lvl' => 'adv', 'q' => 'An automation uses an LLM to decide whether a lead is "hot". How should its output be designed?',
      'o' => ['a' => 'Free text that a salesperson reads later and decides on by hand', 'b' => 'Validated JSON (score, tier, reason) with a fallback if it is invalid', 'c' => 'A single emoji (🔥, 🙂 or ❄️) that the CRM maps to a lead stage', 'd' => 'Whatever format the model prefers that day, so it can explain itself fully'], 'a' => 'b'],
    ['id' => 'm03', 'lvl' => 'adv', 'q' => 'Your AI-generated LinkedIn posts get impressions but almost no comments. What is the best next step?',
      'o' => ['a' => 'Post twice as often using the same prompts so the algorithm sees more activity', 'b' => 'Add real stories, data and opinions, and end with a specific question', 'c' => 'Buy engagement from a growth service for the first hour to trigger the algorithm', 'd' => 'Switch off AI completely and only post when someone has time to write by hand'], 'a' => 'b'],
    ['id' => 'm04', 'lvl' => 'adv', 'q' => 'Which task suits a coding agent such as Claude Code or OpenAI Codex for a marketer?',
      'o' => ['a' => 'Approving the monthly ad budget and moving money between campaigns on its own', 'b' => 'Building a landing page or a script that pulls ad data into a sheet', 'c' => 'Writing the company\'s legal terms and privacy policy and publishing them directly', 'd' => 'Replacing the CRM by storing all leads in files it creates on your laptop'], 'a' => 'b'],
  ]),

  'tasks' => [
    'executive' => [
      ['id' => 't1', 'title' => 'AI content engine', 'q' => 'Design a weekly workflow that produces 5 LinkedIn posts, 3 Reel scripts, 1 blog post and 1 newsletter for an AI services company. Name the tools at each step (ChatGPT/Claude, image/video AI, scheduler, automation), how you keep the brand voice consistent, where humans review, and how many hours it takes per week.',
        'rubric' => 'Clear pipeline: research/ideas → briefs → drafts → visuals → review → scheduling → analytics loop; specific tools (Custom GPT/Claude Project with brand guide, image/video AI, Buffer/Hootsuite/Meta Business Suite, n8n/Make); human review and fact-check points; realistic hours; repurposing one idea across formats; measurement.'],
      ['id' => 't2', 'title' => 'Automation build', 'q' => 'Describe an n8n or Make flow: website and Meta lead forms → AI qualification → CRM → instant WhatsApp/email reply → sales alert for hot leads → weekly report. Write the exact qualification prompt you would give the LLM, including the JSON it must return.',
        'rubric' => 'Correct triggers and nodes; dedupe; CRM write; approved WhatsApp templates and opt-in; prompt defines criteria (budget, timeline, fit) and demands strict JSON (score, tier, reason, next_action); validation and fallback; error handling and logging; human handover; weekly report from computed metrics.'],
      ['id' => 't3', 'title' => '30-day launch plan', 'q' => 'Plan a 30-day campaign for a "Free AI Audit" offer for small and mid-size businesses in the UAE with a ₹2,00,000 budget. Give channels and budget split, the creatives AI will help produce, the funnel, KPIs with targets (CPL, booked calls, cost per booked call) and what you would report each week.',
        'rubric' => 'Budget split adds up; B2B-fit channels (LinkedIn, Google Search, Meta retargeting, WhatsApp, email); clear funnel to booked call; realistic targets with maths (e.g. CPL and lead-to-call rate → cost per booked call); AI creative variants with testing plan; weekly reporting and optimisation actions.'],
      ['id' => 't4', 'title' => 'Proof of work', 'q' => 'Describe an AI marketing workflow, automation or AI agent you built that is in real use. What problem did it solve, what tools did you use, and what was the measurable result? Share links if you can.',
        'rubric' => 'Specific, credible project with named tools, architecture and personal ownership; measurable results (time saved, leads, CPL, revenue).'],
    ],
  ],

  'tools' => array_values(array_unique(array_merge($dm['tools'], ['Buffer / Hootsuite / Meta Business Suite', 'ElevenLabs / AI video tools']))),
];
