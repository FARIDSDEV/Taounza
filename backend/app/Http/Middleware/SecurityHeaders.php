<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/*
 * Security headers on every response.
 *  - Always: nosniff, no framing, strict referrer, locked-down browser features, COOP.
 *  - HSTS: only over HTTPS in production.
 *  - Admin API: never cached (tokens, personal data of citizens).
 *  - HTML pages (the SPA shell): Content-Security-Policy. Scripts are 'self' only, so an injected
 *    <script> cannot run; there is no inline script and no eval.
 */
class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);
        $h = $response->headers;

        $h->set('X-Content-Type-Options', 'nosniff');
        $h->set('X-Frame-Options', 'DENY');
        $h->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $h->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
        $h->set('Cross-Origin-Opener-Policy', 'same-origin');

        if ($request->isSecure() && app()->isProduction()) {
            $h->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }

        if ($request->is('api/admin', 'api/admin/*')) {
            $h->set('Cache-Control', 'no-store, private');
        }

        if (config('security.csp.enabled') && str_starts_with((string) $h->get('Content-Type'), 'text/html')) {
            $name = config('security.csp.report_only') ? 'Content-Security-Policy-Report-Only' : 'Content-Security-Policy';
            $h->set($name, $this->policy($request));
        }

        return $response;
    }

    private function policy(Request $request): string
    {
        $connect = trim("'self' " . config('security.csp.extra_connect'));
        $img = trim("'self' data: blob: https://*.tile.openstreetmap.org " . config('security.csp.extra_img'));

        $directives = [
            "default-src 'self'",
            "script-src 'self'",
            // React sets some style="" attributes; styles cannot execute code, so this is the accepted trade-off.
            "style-src 'self' 'unsafe-inline'",
            "img-src $img",
            "font-src 'self' data:",
            "connect-src $connect",
            // Videos are embedded from YouTube's cookieless domain only.
            'frame-src https://www.youtube-nocookie.com',
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            "frame-ancestors 'none'",
        ];

        if ($request->isSecure()) {
            $directives[] = 'upgrade-insecure-requests';
        }

        return implode('; ', $directives);
    }
}
