<?php
namespace App\Controllers;

use App\Config\Database;
use App\Models\User;
use PDO;

class UserController
{
    private $db;
    private $userModel;

    public function __construct()
    {
        $database = new Database();
        $this->db = $database->getConnection();
        $this->userModel = new User($this->db);
    }

    public function create($data)
    {
        if (!isset($data['name']) || !isset($data['email']) || !isset($data['password'])) {
            return json_encode(["status" => "error", "message" => "Incomplete data. Name, email and password are required."]);
        }

        if ($this->userModel->create($data)) {
            return json_encode(["status" => "success", "message" => "User provisioned successfully."]);
        } else {
            return json_encode(["status" => "error", "message" => "Unable to provision user. Email might already be in use."]);
        }
    }

    public function getAll()
    {
        $stmt = $this->userModel->getAll();
        return json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    }

    public function login($data)
    {
        if (!isset($data['email']) || !isset($data['password'])) {
            return json_encode(["status" => "error", "message" => "Email and password are required."]);
        }

        $user = $this->userModel->verify($data['email'], $data['password']);

        if ($user) {
            return json_encode([
                "status" => "success",
                "message" => "Authentication successful",
                "user" => [
                    "name" => $user['name'],
                    "email" => $user['email'],
                    "role" => $user['role']
                ]
            ]);
        } else {
            return json_encode(["status" => "error", "message" => "Invalid credentials."]);
        }
    }
}
