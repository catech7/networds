<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
require_once 'db.php';

$category = $_GET['category'] ?? 'all';
$search = $_GET['search'] ?? '';

$sql = "SELECT id, title as term, definition, example_usage as example, category FROM terms";
$conditions = [];

if($category !== 'all') {
    $conditions[] = "category = '$category'";
}

if(!empty($search)) {
    $conditions[] = "(title LIKE '%$search%' OR definition LIKE '%$search%')";
}

if(count($conditions) > 0) {
    $sql .= " WHERE " . implode(" AND ", $conditions);
}

$sql .= " ORDER BY title ASC";

$result = $conn->query($sql);

$data = [];
while($row = $result->fetch_assoc()){
    $data[] = $row;
}

echo json_encode([
    "status" => "success",
    "data" => $data,
    "total" => count($data)
]);

$conn->close();
?>