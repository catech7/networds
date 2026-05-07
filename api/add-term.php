<?php
header('Content-Type: application/json');
require_once 'db.php';

$title = $_POST['title'] ?? '';
$definition = $_POST['definition'] ?? '';
$example = $_POST['example_usage'] ?? '';
$category = $_POST['category'] ?? 'umum';

if(empty($title) || empty($definition)) {
    echo json_encode([
        "status" => "error",
        "message" => "Istilah dan definisi harus diisi"
    ]);
    exit;
}

// Gunakan prepared statement untuk keamanan
$stmt = $conn->prepare("INSERT INTO terms(title, definition, example_usage, category) VALUES(?, ?, ?, ?)");
$stmt->bind_param("ssss", $title, $definition, $example, $category);

if($stmt->execute()){
    echo json_encode([
        "status" => "success",
        "message" => "Istilah berhasil ditambahkan",
        "id" => $conn->insert_id
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Gagal menambahkan: " . $stmt->error
    ]);
}

$stmt->close();
$conn->close();
?>