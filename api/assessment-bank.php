<?php
// Index of the hiring assessments (/careers/assessment/). Each role's questions and answer keys live in
// assess-<role>.php (each returns 404 when opened directly). Loaded by assessment.php and results.php; opening this URL returns 404.
if (!defined('NX_ASSESS')) { http_response_code(404); exit; }

$levels = [
  'intern'      => 'Internship',
  'fresher'     => 'Fresher (0–1 year)',
  'experienced' => 'Experienced (1+ years)',
  'executive'   => 'Executive',
];

// Order here is the order shown on the Careers page and in the HR dashboard.
$roles = [];
foreach (['digital-marketing', 'performance-marketing', 'seo', 'ai-video-editor', 'graphic-designer', 'ai-development', 'ai-marketing-executive'] as $slug) {
  $roles[$slug] = require __DIR__ . '/assess-' . $slug . '.php';
}

return [
  'roles' => $roles,
  'level_labels' => $levels,
  // Pass marks for the verdict, by level. mcq_go / mcq_no: multiple-choice %; overall_go / overall_no: weighted score when AI grading is on.
  'pass' => [
    'intern'      => ['mcq_go' => 60, 'mcq_no' => 40, 'overall_go' => 60, 'overall_no' => 45],
    'fresher'     => ['mcq_go' => 65, 'mcq_no' => 45, 'overall_go' => 65, 'overall_no' => 50],
    'experienced' => ['mcq_go' => 70, 'mcq_no' => 50, 'overall_go' => 70, 'overall_no' => 55],
    'executive'   => ['mcq_go' => 70, 'mcq_no' => 50, 'overall_go' => 70, 'overall_no' => 55],
  ],
];
