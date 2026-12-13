<?php
/**
 * Airsol HVAC – Read-only Streamable HTTP MCP endpoint for static Hostinger hosting.
 *
 * Reads build-time catalog data from ./mcp-catalog.json and static site text
 * from ../llms.txt and ../index.md. Supports JSON-RPC 2.0 POST requests for:
 *   initialize, notifications/initialized, ping, tools/list, tools/call,
 *   resources/list, resources/read.
 */

declare(strict_types=1);

const MCP_SERVER_NAME    = 'com.airsolhvac/hvac-tools';
const MCP_SERVER_VERSION = '1.0.0';
const MCP_PROTOCOL       = '2025-03-26';
const MAX_MCP_BODY_BYTES = 64 * 1024;

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($method === 'GET') {
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: public, max-age=300');
    echo json_encode([
        'name' => MCP_SERVER_NAME,
        'version' => MCP_SERVER_VERSION,
        'protocolVersion' => MCP_PROTOCOL,
        'transport' => 'streamable-http',
        'serverCard' => 'https://www.airsolhvac.com/.well-known/mcp/server-card.json',
        'note' => 'Send JSON-RPC 2.0 POST requests (initialize, tools/list, tools/call, resources/list, resources/read) to this endpoint.',
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

if ($method !== 'POST') {
    header('Allow: POST, GET, OPTIONS');
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed'], JSON_UNESCAPED_SLASHES);
    exit;
}

$raw = file_get_contents('php://input', false, null, 0, MAX_MCP_BODY_BYTES + 1);
if ($raw === false || strlen($raw) > MAX_MCP_BODY_BYTES) {
    http_response_code(413);
    echo json_encode(['jsonrpc' => '2.0', 'id' => null, 'error' => ['code' => -32600, 'message' => 'Request body too large']], JSON_UNESCAPED_SLASHES);
    exit;
}

$req = json_decode($raw, true);
if (!is_array($req) || ($req['jsonrpc'] ?? null) !== '2.0' || !is_string($req['method'] ?? null)) {
    http_response_code(400);
    echo json_encode(['jsonrpc' => '2.0', 'id' => $req['id'] ?? null, 'error' => ['code' => -32600, 'message' => 'Invalid JSON-RPC 2.0 request']], JSON_UNESCAPED_SLASHES);
    exit;
}

$id        = $req['id'] ?? null;
$rpcMethod = $req['method'];
$params    = is_array($req['params'] ?? null) ? $req['params'] : [];

function rpc_ok(mixed $id, array $result): never
{
    http_response_code(200);
    echo json_encode(['jsonrpc' => '2.0', 'id' => $id, 'result' => $result], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function rpc_err(mixed $id, int $code, string $message): never
{
    http_response_code(200);
    echo json_encode(['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function tool_ok(mixed $data): array
{
    return [
        'content' => [['type' => 'text', 'text' => json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)]],
        'isError' => false,
    ];
}

function tool_err(string $message, array $extra = []): array
{
    return [
        'content' => [['type' => 'text', 'text' => json_encode(['ok' => false, 'error' => $message] + $extra, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)]],
        'isError' => true,
    ];
}

function load_catalog(): array
{
    $file = __DIR__ . '/mcp-catalog.json';
    if (!is_readable($file)) {
        return [];
    }
    $decoded = json_decode((string) file_get_contents($file), true);
    return is_array($decoded) ? $decoded : [];
}

function mcp_tools(): array
{
    $catalog = load_catalog();
    $sectors = array_map(fn($s) => (string) ($s['id'] ?? ''), $catalog['sectors'] ?? []);
    $sectorEnum = array_values(array_unique(array_merge(['all'], array_filter($sectors))));

    return [
        [
            'name' => 'get_company_information',
            'description' => "Get Airsol HVAC Industry's company overview, manufacturer positioning, tagline, official contacts, Ahmedabad facility address, manufacturing capacity & machinery, and markets served. Read-only.",
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'section' => ['type' => 'string', 'enum' => ['all', 'overview', 'contact', 'locations', 'markets', 'capacity']],
                ],
                'additionalProperties' => false,
            ],
            'annotations' => ['readOnlyHint' => true],
        ],
        [
            'name' => 'get_hvac_services',
            'description' => "Retrieve Airsol HVAC Industry's engineering services (and optionally manufactured equipment lines). Supports keyword query or exact slug lookup. Read-only.",
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'slug' => ['type' => 'string', 'maxLength' => 80],
                    'query' => ['type' => 'string', 'maxLength' => 100],
                    'includeProducts' => ['type' => 'boolean'],
                ],
                'additionalProperties' => false,
            ],
            'annotations' => ['readOnlyHint' => true],
        ],
        [
            'name' => 'get_project_types',
            'description' => 'List valid HVAC, cleanroom, ductwork, fire safety, AirnoX, and biogas drying projectType options accepted for quotations. Read-only.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => new stdClass(),
                'additionalProperties' => false,
            ],
            'annotations' => ['readOnlyHint' => true],
        ],
        [
            'name' => 'get_project_details',
            'description' => 'Browse Airsol client installations by sector or keyword, or look up project scope, equipment, and overview by slug. Read-only.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'slug' => ['type' => 'string', 'maxLength' => 80],
                    'sector' => ['type' => 'string', 'enum' => $sectorEnum],
                    'query' => ['type' => 'string', 'maxLength' => 100],
                ],
                'additionalProperties' => false,
            ],
            'annotations' => ['readOnlyHint' => true],
        ],
        [
            'name' => 'calculate_hvac_airflow',
            'description' => 'Run preliminary HVAC calculations: CFM/CMH conversion, ACH room ventilation sizing, or commercial kitchen hood exhaust estimate. Read-only.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'mode' => ['type' => 'string', 'enum' => ['convert', 'ach', 'kitchen_exhaust']],
                    'airflow' => ['type' => 'number'],
                    'unit' => ['type' => 'string', 'enum' => ['cfm', 'cmh', 'ft', 'm']],
                    'length' => ['type' => 'number'],
                    'width' => ['type' => 'number'],
                    'height' => ['type' => 'number'],
                    'ach' => ['type' => 'number'],
                    'hoodStyle' => ['type' => 'string', 'enum' => ['wall', 'single-island', 'double-island']],
                    'duty' => ['type' => 'string', 'enum' => ['light', 'medium', 'heavy', 'extra-heavy']],
                ],
                'required' => ['mode'],
                'additionalProperties' => false,
            ],
            'annotations' => ['readOnlyHint' => true],
        ],
    ];
}

if ($rpcMethod === 'notifications/initialized' || $id === null && str_starts_with($rpcMethod, 'notifications/')) {
    http_response_code(202);
    exit;
}

if ($rpcMethod === 'ping') {
    rpc_ok($id, []);
}

if ($rpcMethod === 'initialize') {
    rpc_ok($id, [
        'protocolVersion' => MCP_PROTOCOL,
        'capabilities' => [
            'tools' => ['listChanged' => false],
            'resources' => ['subscribe' => false, 'listChanged' => false],
        ],
        'serverInfo' => [
            'name' => MCP_SERVER_NAME,
            'title' => 'Airsol HVAC Industry MCP Server',
            'version' => MCP_SERVER_VERSION,
        ],
    ]);
}

if ($rpcMethod === 'tools/list') {
    rpc_ok($id, ['tools' => mcp_tools()]);
}

if ($rpcMethod === 'resources/list') {
    rpc_ok($id, [
        'resources' => [
            ['uri' => 'https://www.airsolhvac.com/llms.txt', 'name' => 'Airsol llms.txt', 'mimeType' => 'text/plain'],
            ['uri' => 'https://www.airsolhvac.com/index.md', 'name' => 'Airsol Homepage Markdown', 'mimeType' => 'text/markdown'],
        ],
    ]);
}

if ($rpcMethod === 'resources/read') {
    $uri = $params['uri'] ?? '';
    $root = dirname(__DIR__);
    if ($uri === 'https://www.airsolhvac.com/llms.txt' && is_readable($root . '/llms.txt')) {
        rpc_ok($id, ['contents' => [['uri' => $uri, 'mimeType' => 'text/plain', 'text' => (string) file_get_contents($root . '/llms.txt')]]]);
    }
    if ($uri === 'https://www.airsolhvac.com/index.md' && is_readable($root . '/index.md')) {
        rpc_ok($id, ['contents' => [['uri' => $uri, 'mimeType' => 'text/markdown', 'text' => (string) file_get_contents($root . '/index.md')]]]);
    }
    rpc_err($id, -32002, 'Resource not found');
}

if ($rpcMethod === 'tools/call') {
    $toolName = $params['name'] ?? '';
    $args     = $params['arguments'] ?? [];
    if (!is_string($toolName) || !is_array($args)) {
        rpc_err($id, -32602, 'Invalid tools/call parameters');
    }

    $catalog = load_catalog();

    if ($toolName === 'get_company_information') {
        $section = $args['section'] ?? 'all';
        if (!is_string($section) || !in_array($section, ['all', 'overview', 'contact', 'locations', 'markets', 'capacity'], true)) {
            rpc_ok($id, tool_err("Invalid 'section'. Allowed: all, overview, contact, locations, markets, capacity."));
        }
        $c = $catalog['company'] ?? [];
        $out = [];
        if ($section === 'all' || $section === 'overview') {
            $out['overview'] = array_intersect_key($c, array_flip(['name', 'legalName', 'positioning', 'tagline', 'url', 'certifications', 'memberships']));
        }
        if ($section === 'all' || $section === 'contact') {
            $out['contact'] = array_intersect_key($c, array_flip(['email', 'emails', 'phones', 'instagram']));
        }
        if ($section === 'all' || $section === 'locations') {
            $out['locations'] = $c['locations'] ?? [];
        }
        if ($section === 'all' || $section === 'markets') {
            $out['markets'] = $c['markets'] ?? [];
        }
        if ($section === 'all' || $section === 'capacity') {
            $out['capacity'] = $catalog['manufacturingCapacity'] ?? [];
        }
        rpc_ok($id, tool_ok($out));
    }

    if ($toolName === 'get_hvac_services') {
        $services = $catalog['services'] ?? [];
        $products = $catalog['products'] ?? [];
        $slug = isset($args['slug']) ? (is_string($args['slug']) ? trim($args['slug']) : null) : '';
        if ($slug === null) {
            rpc_ok($id, tool_err("Invalid 'slug': expected string."));
        }
        if ($slug !== '') {
            foreach ($services as $s) {
                if (($s['slug'] ?? '') === $slug) {
                    rpc_ok($id, tool_ok(['service' => $s]));
                }
            }
            rpc_ok($id, tool_err("Unknown service slug '{$slug}'.", ['availableSlugs' => array_column($services, 'slug')]));
        }
        $query = isset($args['query']) ? (is_string($args['query']) ? mb_strtolower(trim($args['query'])) : null) : '';
        if ($query === null || mb_strlen($query) > 100) {
            rpc_ok($id, tool_err("Invalid 'query': expected string up to 100 chars."));
        }
        $includeProducts = ($args['includeProducts'] ?? false) === true;
        $matchFn = fn(array $item) => $query === '' || str_contains(mb_strtolower(json_encode($item) ?: ''), $query);
        $matchedServices = array_values(array_map(
            fn($s) => array_intersect_key($s, array_flip(['slug', 'name', 'short', 'summary', 'quoteProjectType', 'url'])),
            array_filter($services, $matchFn)
        ));
        $result = ['count' => count($matchedServices), 'services' => $matchedServices];
        if ($includeProducts) {
            $result['products'] = array_values(array_filter($products, $matchFn));
        }
        rpc_ok($id, tool_ok($result));
    }

    if ($toolName === 'get_project_types') {
        if ($args !== []) {
            rpc_ok($id, tool_err('get_project_types takes no input parameters.'));
        }
        rpc_ok($id, tool_ok(['projectTypes' => $catalog['projectTypes'] ?? []]));
    }

    if ($toolName === 'get_project_details') {
        $projects = $catalog['projects'] ?? [];
        $sectors  = $catalog['sectors'] ?? [];
        $slug = isset($args['slug']) ? (is_string($args['slug']) ? trim($args['slug']) : null) : '';
        if ($slug === null) {
            rpc_ok($id, tool_err("Invalid 'slug': expected string."));
        }
        if ($slug !== '') {
            foreach ($projects as $p) {
                if (($p['slug'] ?? '') === $slug) {
                    rpc_ok($id, tool_ok(['project' => $p]));
                }
            }
            rpc_ok($id, tool_err("Unknown project slug '{$slug}'.", ['availableSlugs' => array_column($projects, 'slug')]));
        }
        $sectorIds = array_merge(['all'], array_column($sectors, 'id'));
        $sector = $args['sector'] ?? 'all';
        if (!is_string($sector) || !in_array($sector, $sectorIds, true)) {
            rpc_ok($id, tool_err("Invalid 'sector'."));
        }
        $query = isset($args['query']) ? (is_string($args['query']) ? mb_strtolower(trim($args['query'])) : null) : '';
        if ($query === null || mb_strlen($query) > 100) {
            rpc_ok($id, tool_err("Invalid 'query': expected string up to 100 chars."));
        }
        $matched = [];
        foreach ($projects as $p) {
            if ($sector !== 'all' && ($p['sector'] ?? '') !== $sector) {
                continue;
            }
            if ($query !== '' && !str_contains(mb_strtolower(json_encode($p) ?: ''), $query)) {
                continue;
            }
            $matched[] = array_intersect_key($p, array_flip(['slug', 'client', 'sector', 'subtitle', 'location', 'equipment', 'scope', 'url']));
        }
        rpc_ok($id, tool_ok(['count' => count($matched), 'sectors' => $sectors, 'projects' => $matched]));
    }

    if ($toolName === 'calculate_hvac_airflow') {
        $mode = $args['mode'] ?? '';
        $cmhPerCfm = 1.69901;
        $m3ToFt3 = 35.3147;
        $ftPerM = 3.28084;
        if ($mode === 'convert') {
            $val = isset($args['airflow']) && is_numeric($args['airflow']) ? (float) $args['airflow'] : -1;
            $unit = ($args['unit'] ?? 'cfm') === 'cmh' ? 'cmh' : 'cfm';
            if (!is_finite($val) || $val <= 0) {
                rpc_ok($id, tool_err("Provide a positive numeric 'airflow' value."));
            }
            $cfm = $unit === 'cfm' ? $val : $val / $cmhPerCfm;
            $cmh = $unit === 'cmh' ? $val : $val * $cmhPerCfm;
            rpc_ok($id, tool_ok([
                'cfm' => round($cfm, 2),
                'cmh' => round($cmh, 2),
                'm3s' => round($cmh / 3600, 4),
                'lps' => round($cmh / 3.6, 2),
            ]));
        }
        if ($mode === 'ach') {
            $vals = [];
            foreach (['length', 'width', 'height', 'ach'] as $k) {
                if (!isset($args[$k]) || !is_numeric($args[$k]) || (float) $args[$k] <= 0) {
                    rpc_ok($id, tool_err('Provide positive numbers for length, width, height, and ach.'));
                }
                $vals[$k] = (float) $args[$k];
            }
            $unit = ($args['unit'] ?? 'ft') === 'm' ? 'm' : 'ft';
            $vol = $vals['length'] * $vals['width'] * $vals['height'];
            $volFt3 = $unit === 'ft' ? $vol : $vol * $m3ToFt3;
            $cfm = ($volFt3 * $vals['ach']) / 60.0;
            rpc_ok($id, tool_ok([
                'volumeFt3' => round($volFt3, 2),
                'volumeM3' => round($volFt3 / $m3ToFt3, 2),
                'cfm' => round($cfm, 2),
                'cmh' => round($cfm * $cmhPerCfm, 2),
            ]));
        }
        if ($mode === 'kitchen_exhaust') {
            if (!isset($args['length']) || !is_numeric($args['length']) || (float) $args['length'] <= 0) {
                rpc_ok($id, tool_err("Provide a positive numeric hood 'length'."));
            }
            $length = (float) $args['length'];
            $unit = ($args['unit'] ?? 'ft') === 'm' ? 'm' : 'ft';
            $lengthFt = $unit === 'ft' ? $length : $length * $ftPerM;
            $rates = [
                'wall' => ['light' => 200, 'medium' => 300, 'heavy' => 400, 'extra-heavy' => 550],
                'single-island' => ['light' => 400, 'medium' => 500, 'heavy' => 600, 'extra-heavy' => 700],
                'double-island' => ['light' => 250, 'medium' => 300, 'heavy' => 400, 'extra-heavy' => 550],
            ];
            $style = is_string($args['hoodStyle'] ?? null) && isset($rates[$args['hoodStyle']]) ? $args['hoodStyle'] : 'wall';
            $duty  = is_string($args['duty'] ?? null) && isset($rates[$style][$args['duty']]) ? $args['duty'] : 'medium';
            $rate  = $rates[$style][$duty];
            $sides = $style === 'double-island' ? 2 : 1;
            $cfm   = $lengthFt * $rate * $sides;
            rpc_ok($id, tool_ok([
                'lengthFt' => round($lengthFt, 2),
                'rateCfmPerFt' => $rate,
                'sides' => $sides,
                'cfm' => round($cfm, 2),
                'cmh' => round($cfm * $cmhPerCfm, 2),
            ]));
        }
        rpc_ok($id, tool_err("Unsupported mode. Use 'convert', 'ach', or 'kitchen_exhaust'."));
    }

    rpc_err($id, -32601, "Unknown tool '{$toolName}'");
}

rpc_err($id, -32601, "Method '{$rpcMethod}' not supported");
