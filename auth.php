<?php
/**
 * FlavorCompass — PHP Backend
 * auth.php
 *
 * Handles:
 *   - User registration
 *   - User login / session management
 *   - Password hashing & verification
 *   - AJAX JSON responses for the frontend
 *
 * Usage:
 *   POST /auth.php?action=register  { first_name, last_name, email, password }
 *   POST /auth.php?action=login     { email, password }
 *   POST /auth.php?action=logout
 *   GET  /auth.php?action=me        — returns current session user
 *
 * Database: MySQL/MariaDB (configure credentials below)
 */

/* ─── CONFIG ─────────────────────────────────────────────── */
define('DB_HOST', 'localhost');
define('DB_USER', 'root');          // ← change in production
define('DB_PASS', '');              // ← change in production
define('DB_NAME', 'flavorcompass');

/* ─── HELPERS ────────────────────────────────────────────── */
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

session_set_cookie_params([
    'httponly' => true,
    'samesite' => 'Lax'
]);

session_start();

/**
 * Return a JSON response and exit.
 */
function respond(bool $success, string $message, array $data = []): void {
    echo json_encode(array_merge([
        'success' => $success,
        'message' => $message,
    ], $data));
    exit;
}

/**
 * Validate an email address.
 */
function isValidEmail(string $email): bool {
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

/**
 * Sanitize a string.
 */
function clean(string $val): string {
    return trim($val);
}

/* ─── DATABASE CONNECTION ────────────────────────────────── */
function getDB(): mysqli {
    static $db = null;
    if ($db === null) {
        $db = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
        if ($db->connect_error) {
            respond(false, 'Database connection failed: ' . $db->connect_error);
        }
        $db->set_charset('utf8mb4');
    }
    return $db;
}

/**
 * Create the users table if it does not exist.
 * Run once on first boot.
 */
function ensureSchema(): void {
    $db = getDB();
    $db->query("CREATE TABLE IF NOT EXISTS users (
        id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        first_name  VARCHAR(80)  NOT NULL,
        last_name   VARCHAR(80)  NOT NULL DEFAULT '',
        email       VARCHAR(180) NOT NULL UNIQUE,
        password    VARCHAR(255) NOT NULL,
        created_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
        last_login  DATETIME
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
}

/* ─── ACTIONS ────────────────────────────────────────────── */

/**
 * POST /auth.php?action=register
 * Body: { first_name, last_name, email, password }
 */
function handleRegister(): void {
    $input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

    $firstName = clean($input['first_name'] ?? '');
    $lastName  = clean($input['last_name']  ?? '');
    $email     = strtolower(trim($input['email']    ?? ''));
    $password  = $input['password'] ?? '';

    /* ── Validation ── */
    if (empty($firstName)) {
        respond(false, 'First name is required.');
    }
    if (!isValidEmail($email)) {
        respond(false, 'Please enter a valid email address.');
    }
    if (strlen($password) < 8) {
        respond(false, 'Password must be at least 8 characters.');
    }

    $db = getDB();

    /* ── Check existing user ── */
    $stmt = $db->prepare('SELECT id FROM users WHERE email = ?');
    $stmt->bind_param('s', $email);
    $stmt->execute();
    $stmt->store_result();
    if ($stmt->num_rows > 0) {
        respond(false, 'An account with this email already exists.');
    }
    $stmt->close();

    /* ── Insert new user ── */
    $hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

    $stmt = $db->prepare('INSERT INTO users (first_name, last_name, email, password) VALUES (?, ?, ?, ?)');
    $stmt->bind_param('ssss', $firstName, $lastName, $email, $hash);

    if (!$stmt->execute()) {
        respond(false, 'Registration failed. Please try again.');
    }

    $userId = $stmt->insert_id;
    $stmt->close();

    /* ── Start session ── */
    $_SESSION['user_id']    = $userId;
    $_SESSION['user_name']  = $firstName;
    $_SESSION['user_email'] = $email;

    respond(true, 'Account created successfully!', [
        'user' => [
            'id'         => $userId,
            'first_name' => $firstName,
            'email'      => $email,
        ]
    ]);
}

/**
 * POST /auth.php?action=login
 * Body: { email, password }
 */
function handleLogin(): void {
    $input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

    $email    = strtolower(trim($input['email']    ?? ''));
    $password = $input['password'] ?? '';

    if (!isValidEmail($email)) {
        respond(false, 'Please enter a valid email address.');
    }
    if (empty($password)) {
        respond(false, 'Please enter your password.');
    }

    $db = getDB();

    /* ── Fetch user ── */
    $stmt = $db->prepare('SELECT id, first_name, email, password FROM users WHERE email = ?');
    $stmt->bind_param('s', $email);
    $stmt->execute();
    $result = $stmt->get_result();
    $user   = $result->fetch_assoc();
    $stmt->close();

    if (!$user || !password_verify($password, $user['password'])) {
        respond(false, 'Incorrect email or password.');
    }
    /* ── Update last_login ── */
    $stmt = $db->prepare('UPDATE users SET last_login = NOW() WHERE id = ?');
    $stmt->bind_param('i', $user['id']);
    $stmt->execute();
    $stmt->close();

    /* ── Start session ── */
    session_regenerate_id(true);
    $_SESSION['user_id']    = $user['id'];
    $_SESSION['user_name']  = $user['first_name'];
    $_SESSION['user_email'] = $user['email'];

    respond(true, 'Logged in successfully!', [
        'user' => [
            'id'         => $user['id'],
            'first_name' => $user['first_name'],
            'email'      => $user['email'],
        ]
    ]);
}

/**
 * POST /auth.php?action=logout
 */
function handleLogout(): void {
    session_unset();
    session_destroy();
    respond(true, 'Logged out successfully.');
}

/**
 * GET /auth.php?action=me
 * Returns the currently logged-in user from session.
 */
function handleMe(): void {
    if (!empty($_SESSION['user_id'])) {
        respond(true, 'Authenticated.', [
            'user' => [
                'id'         => $_SESSION['user_id'],
                'first_name' => $_SESSION['user_name'],
                'email'      => $_SESSION['user_email'],
            ]
        ]);
    }
    respond(false, 'Not authenticated.', ['user' => null]);
}

/* ─── ROUTER ─────────────────────────────────────────────── */
ensureSchema();

$action = $_GET['action'] ?? $_POST['action'] ?? 'me';

switch ($action) {
    case 'register':
        handleRegister();
        break;
    case 'login':
        handleLogin();
        break;
    case 'logout':
        handleLogout();
        break;
    case 'me':
        handleMe();
        break;
    default:
        respond(false, 'Unknown action: ' . htmlspecialchars($action));
}
