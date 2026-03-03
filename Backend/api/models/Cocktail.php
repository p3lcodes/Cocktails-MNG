<?php
namespace App\Models;

class Cocktail
{
    private $conn;
    private $table_name = "cocktails";

    public $id;
    public $name;
    public $image;
    public $alcoholic;
    public $category;
    public $strength_level;
    public $sweetness_level;

    public function __construct($db)
    {
        $this->conn = $db;
    }

    public function read()
    {
        $query = "SELECT * FROM " . $this->table_name . " ORDER BY created_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }
}
