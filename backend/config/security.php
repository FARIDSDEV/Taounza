<?php

return [
    // Reject PDFs containing JavaScript / launch actions / embedded files.
    'strict_pdf' => (bool) env('SECURITY_STRICT_PDF', true),

    // Content-Security-Policy is sent on the HTML pages served by Laravel (the SPA shell).
    // Start with CSP_REPORT_ONLY=true to see violations in the browser console before enforcing.
    'csp' => [
        'enabled' => (bool) env('CSP_ENABLED', true),
        'report_only' => (bool) env('CSP_REPORT_ONLY', false),
        // Extra origins (space separated), e.g. when the API or media live on another domain.
        'extra_connect' => env('CSP_EXTRA_CONNECT', ''),
        'extra_img' => env('CSP_EXTRA_IMG', ''),
    ],

    'force_https' => (bool) env('FORCE_HTTPS', false),
];
