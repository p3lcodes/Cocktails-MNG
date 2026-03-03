<?php
namespace App\Controllers;

use App\Config\Database;
use App\Models\Cocktail;
use PDO;

class CocktailController
{
    private $db;
    private $cocktailModel;
    private $api_key = "1";

    public function __construct()
    {
        $database = new Database();
        $this->db = $database->getConnection();
        $this->cocktailModel = new Cocktail($this->db);
    }

    public function getAll()
    {
        $stmt = $this->cocktailModel->read();
        return json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    }

    public function getById($id)
    {
        $query = "SELECT * FROM cocktails WHERE id = :id";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':id', $id);
        $stmt->execute();
        return json_encode($stmt->fetch(PDO::FETCH_ASSOC));
    }

    /**
     * Normalizes and stores a cocktail from TheCocktailDB locally
     */
    public function syncFromApi($api_id)
    {
        // 1. Check if already exists (Caching Layer)
        $check_query = "SELECT id FROM cocktails WHERE api_id = :api_id";
        $check_stmt = $this->db->prepare($check_query);
        $check_stmt->bindParam(':api_id', $api_id);
        $check_stmt->execute();

        if ($row = $check_stmt->fetch(PDO::FETCH_ASSOC)) {
            return json_encode(["status" => "exists", "id" => $row['id']]);
        }

        // 2. Fetch from External API
        $url = "https://www.thecocktaildb.com/api/json/v1/{$this->api_key}/lookup.php?i={$api_id}";
        $response = file_get_contents($url);
        $data = json_decode($response, true);

        if (!$data || !isset($data['drinks'][0])) {
            return json_encode(["error" => "Cocktail not found in external API"]);
        }

        $drink = $data['drinks'][0];

        // 3. Normalize Data
        $name = $drink['strDrink'];
        $image = $drink['strDrinkThumb'];
        $alcoholic = $drink['strAlcoholic'];
        $category = $drink['strCategory'];
        $instructions = $drink['strInstructions'];
        $tags = $drink['strTags'];

        // Custom logic: Estimate strength and sweetness based on category/ingredients
        // In a real app, this could be more sophisticated
        $strength = ($alcoholic === 'Alcoholic') ? 7 : 0;
        $sweetness = (strpos(strtolower($category), 'sweet') !== false) ? 8 : 5;

        // 4. Save to Database
        try {
            $this->db->beginTransaction();

            $query = "INSERT INTO cocktails (api_id, name, image, alcoholic, category, instructions, strength_level, sweetness_level, tags) 
                      VALUES (:api_id, :name, :image, :alcoholic, :category, :instructions, :strength, :sweetness, :tags)";

            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':api_id', $api_id);
            $stmt->bindParam(':name', $name);
            $stmt->bindParam(':image', $image);
            $stmt->bindParam(':alcoholic', $alcoholic);
            $stmt->bindParam(':category', $category);
            $stmt->bindParam(':instructions', $instructions);
            $stmt->bindParam(':strength', $strength);
            $stmt->bindParam(':sweetness', $sweetness);
            $stmt->bindParam(':tags', $tags);
            $stmt->execute();

            $cocktail_id = $this->db->lastInsertId();

            // 5. Handle Ingredients
            for ($i = 1; $i <= 15; $i++) {
                $ing_name = $drink['strIngredient' . $i];
                $ing_measure = $drink['strMeasure' . $i];

                if (!$ing_name)
                    break;

                // Ensure ingredient exists in local DB
                $ing_id = $this->getOrCreateIngredient($ing_name);

                // Map to cocktail
                $map_query = "INSERT INTO cocktail_ingredients (cocktail_id, ingredient_id, measure) VALUES (:cid, :iid, :m)";
                $map_stmt = $this->db->prepare($map_query);
                $map_stmt->bindParam(':cid', $cocktail_id);
                $map_stmt->bindParam(':iid', $ing_id);
                $map_stmt->bindParam(':m', $ing_measure);
                $map_stmt->execute();
            }

            $this->db->commit();
            return json_encode(["status" => "synced", "id" => $cocktail_id]);

        } catch (\Exception $e) {
            $this->db->rollBack();
            return json_encode(["error" => $e->getMessage()]);
        }
    }

    private function getOrCreateIngredient($name)
    {
        $name = trim($name);
        $query = "SELECT id FROM ingredients WHERE name = :name";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':name', $name);
        $stmt->execute();

        if ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            return $row['id'];
        }

        $ins_query = "INSERT INTO ingredients (name) VALUES (:name)";
        $ins_stmt = $this->db->prepare($ins_query);
        $ins_stmt->bindParam(':name', $name);
        $ins_stmt->execute();
        return $this->db->lastInsertId();
    }

    public function recommend($prefs)
    {
        $strength = isset($prefs['strength']) ? (int) $prefs['strength'] : 5;
        $sweetness = isset($prefs['sweetness']) ? (int) $prefs['sweetness'] : 5;

        $sql = "SELECT *, 
                (100 - (ABS(strength_level - :s) * 10 + ABS(sweetness_level - :w) * 10)) as match_percentage 
                FROM cocktails 
                ORDER BY match_percentage DESC 
                LIMIT 5";

        $stmt = $this->db->prepare($sql);
        $stmt->bindParam(':s', $strength);
        $stmt->bindParam(':w', $sweetness);
        $stmt->execute();

        return json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    }

    public function createManual($data)
    {
        try {
            $this->db->beginTransaction();

            $query = "INSERT INTO cocktails (name, image, alcoholic, category, instructions, strength_level, sweetness_level, tags) 
                      VALUES (:name, :image, :alcoholic, :category, :instructions, :strength, :sweetness, :tags)";

            $stmt = $this->db->prepare($query);
            $img = $data['image'] ?? 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400';
            $alc = $data['alcoholic'] ?? 'Alcoholic';
            $cat = $data['category'] ?? 'Custom';
            $inst = $data['instructions'] ?? '';
            $st = $data['strength'] ?? 5;
            $sw = $data['sweetness'] ?? 5;
            $tags = $data['tags'] ?? 'Custom';

            $stmt->bindParam(':name', $data['name']);
            $stmt->bindParam(':image', $img);
            $stmt->bindParam(':alcoholic', $alc);
            $stmt->bindParam(':category', $cat);
            $stmt->bindParam(':instructions', $inst);
            $stmt->bindParam(':strength', $st);
            $stmt->bindParam(':sweetness', $sw);
            $stmt->bindParam(':tags', $tags);
            $stmt->execute();

            $cocktail_id = $this->db->lastInsertId();

            if (isset($data['ingredients'])) {
                foreach ($data['ingredients'] as $ing) {
                    $ing_id = $this->getOrCreateIngredient($ing['name']);
                    $measure = $ing['amount'] ?? '1 part';

                    $map_query = "INSERT INTO cocktail_ingredients (cocktail_id, ingredient_id, measure) VALUES (:cid, :iid, :m)";
                    $map_stmt = $this->db->prepare($map_query);
                    $map_stmt->bindParam(':cid', $cocktail_id);
                    $map_stmt->bindParam(':iid', $ing_id);
                    $map_stmt->bindParam(':m', $measure);
                    $map_stmt->execute();
                }
            }

            $this->db->commit();
            return json_encode(["status" => "success", "id" => $cocktail_id]);

        } catch (\Exception $e) {
            $this->db->rollBack();
            return json_encode(["error" => $e->getMessage()]);
        }
    }
}
