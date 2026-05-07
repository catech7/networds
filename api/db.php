<?php
$host = "localhost";
$user = "networds_user";
$password = "PASSWORD_AMAN_123";
$database = "networds_db";

$conn = new mysqli($host, $user, $password, $database);

if($conn->connect_error){
    die(json_encode([
        "status" => "error",
        "message" => "Koneksi database gagal: " . $conn->connect_error
    ]));
}

// Set charset
$conn->set_charset("utf8mb4");
?>