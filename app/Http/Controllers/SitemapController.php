<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    /**
     * The route names of the public pages listed in the sitemap.
     *
     * @var list<string>
     */
    public const PUBLIC_ROUTE_NAMES = ['home', 'destinations', 'view-all', 'guide', 'about', 'itinerary'];

    public function __invoke(Request $request): Response
    {
        // These are all static pages, so there is no real content timestamp to
        // report. Omitting <lastmod> is better than emitting a date that
        // changes on every request, which crawlers read as low-quality churn.
        $urls = collect(self::PUBLIC_ROUTE_NAMES)->map(function (string $name): array {
            return [
                'loc' => route($name),
                'changefreq' => 'weekly',
                'priority' => $name === 'home' ? '1.0' : '0.8',
            ];
        });

        $entries = $urls->map(fn (array $url): string => '    <url>'.PHP_EOL.
            '        <loc>'.e($url['loc']).'</loc>'.PHP_EOL.
            '        <changefreq>'.e($url['changefreq']).'</changefreq>'.PHP_EOL.
            '        <priority>'.e($url['priority']).'</priority>'.PHP_EOL.
            '    </url>')->implode(PHP_EOL);

        $xml = '<?xml version="1.0" encoding="UTF-8"?>'.PHP_EOL.
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'.PHP_EOL.
            $entries.PHP_EOL.
            '</urlset>';

        return response($xml)->header('Content-Type', 'text/xml');
    }
}
