<?php
header('Content-Type: application/json');
require_once 'db.php';

$name = $_POST['name'] ?? '';
$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '';

if(empty($name) || empty($email) || empty($password)) {
    echo json_encode([
        "status" => "error",
        "message" => "Semua field harus diisi"
    ]);
    exit;
}

// Cek email sudah terdaftar atau belum
$check = $conn->query("SELECT id FROM users WHERE email='$email'");
if($check->num_rows > 0) {
    echo json_encode([
        "status" => "error",
        "message" => "Email sudah terdaftar"
    ]);
    exit;
}

$hashedPassword = password_hash($password, PASSWORD_DEFAULT);
$sql = "INSERT INTO users(name, email, password) VALUES('$name', '$email', '$hashedPassword')";

if($conn->query($sql)){
    echo json_encode([
        "status" => "success",
        "message" => "Registrasi berhasil"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Registrasi gagal: " . $conn->error
    ]);
}

$conn->close();
?>