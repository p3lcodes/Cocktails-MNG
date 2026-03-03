<?php
namespace App\Controllers;

use App\Config\Database;
use PDO;

class MenuController
{
    private $db;

    public function __construct()
    {
        $database = new Database();
        $this->db = $database->getConnection();
    }

    public function createMenu($data)
    {
        try {
            $this->db->beginTransaction();

            $query = "INSERT INTO menus (user_id, title, theme_id, layout_style) 
                      VALUES (:uid, :title, :theme, :layout)";

            $stmt = $this->db->prepare($query);
            $uid = 1; // Default user for demo
            $stmt->bindParam(':uid', $uid);
            $stmt->bindParam(':title', $data['title']);
            $stmt->bindParam(':theme', $data['theme_id']);
            $stmt->bindParam(':layout', $data['layout_style']);
            $stmt->execute();

            $menu_id = $this->db->lastInsertId();

            if (isset($data['items'])) {
                foreach ($data['items'] as $index => $item) {
                    $item_query = "INSERT INTO menu_items (menu_id, cocktail_id, custom_description, display_order) 
                                 VALUES (:mid, :cid, :desc, :ord)";
                    $item_stmt = $this->db->prepare($item_query);
                    $item_stmt->bindParam(':mid', $menu_id);
                    $item_stmt->bindParam(':cid', $item['cocktail_id']);
                    $item_stmt->bindParam(':desc', $item['custom_description']);
                    $item_stmt->bindParam(':ord', $index);
                    $item_stmt->execute();
                }
            }

            $this->db->commit();
            return json_encode(["status" => "success", "menu_id" => $menu_id]);
        } catch (\Exception $e) {
            $this->db->rollBack();
            return json_encode(["error" => $e->getMessage()]);
        }
    }

    /**
     * Prepares data for PDF Export
     * In a real production environment, we would use a library like Dompdf here.
     * For this starter, we return the structured data ready for the PDF generator.
     */
    public function exportMenu($id)
    {
        $query = "SELECT m.*, u.name as user_name 
                 FROM menus m 
                 JOIN users u ON m.user_id = u.id 
                 WHERE m.id = :id";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':id', $id);
        $stmt->execute();
        $menu = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$menu)
            return json_encode(["error" => "Menu not found"]);

        // Fetch Items
        $items_query = "SELECT mi.*, c.name, c.image, c.category, c.alcoholic 
                       FROM menu_items mi 
                       JOIN cocktails c ON mi.cocktail_id = c.id 
                       WHERE mi.menu_id = :id 
                       ORDER BY mi.display_order ASC";
        $items_stmt = $this->db->prepare($items_query);
        $items_stmt->bindParam(':id', $id);
        $items_stmt->execute();
        $menu['items'] = $items_stmt->fetchAll(PDO::FETCH_ASSOC);

        return json_encode([
            "status" => "ready",
            "filename" => "P3L_Menu_" . date('Ymd_His') . ".pdf",
            "data" => $menu
        ]);
    }
}
