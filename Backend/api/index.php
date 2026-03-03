<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS, DELETE, PUT");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'config/Database.php';
require_once 'controllers/CocktailController.php';
require_once 'controllers/MenuController.php';
require_once 'controllers/UserController.php';
require_once 'models/Cocktail.php';
require_once 'models/User.php';

use App\Controllers\CocktailController;
use App\Controllers\MenuController;
use App\Controllers\UserController;

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri = explode('/', $uri);

$resource = isset($uri[2]) ? $uri[2] : '';
$id = isset($uri[3]) ? $uri[3] : null;

$cocktailController = new CocktailController();
$menuController = new MenuController();
$userController = new UserController();

switch ($resource) {
    case 'cocktails':
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $data = json_decode(file_get_contents("php://input"), true);
            echo $cocktailController->createManual($data);
        } else if ($id) {
            echo $cocktailController->getById($id);
        } else {
            echo $cocktailController->getAll();
        }
        break;

    case 'sync':
        if ($id) {
            echo $cocktailController->syncFromApi($id);
        }
        break;

    case 'recommend':
        $data = json_decode(file_get_contents("php://input"), true);
        echo $cocktailController->recommend($data);
        break;

    case 'menu':
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $data = json_decode(file_get_contents("php://input"), true);
            echo $menuController->createMenu($data);
        } else if ($id && strpos($_SERVER['REQUEST_URI'], 'export') !== false) {
            echo $menuController->exportMenu($id);
        }
        break;

    case 'users':
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $data = json_decode(file_get_contents("php://input"), true);
            echo $userController->create($data);
        } else {
            echo $userController->getAll();
        }
        break;

    case 'login':
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $data = json_decode(file_get_contents("php://input"), true);
            echo $userController->login($data);
        }
        break;

    default:
        http_response_code(404);
        echo json_encode(["message" => "Resource not found."]);
        break;
}
