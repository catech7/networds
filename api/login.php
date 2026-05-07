<?php
header('Content-Type: application/json');
require_once 'db.php';

$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '';

if(empty($email) || empty($password)) {
    echo json_encode([
        "status" => "error",
        "message" => "Email dan password harus diisi"
    ]);
    exit;
}

$sql = "SELECT * FROM users WHERE email='$email'";
$result = $conn->query($sql);

if($result->num_rows > 0){
    $user = $result->fetch_assoc();
    
    // Jika password belum di-hash di DB
    if(password_verify($password, $user['password'])){
        unset($user['password']); // Hapus password dari response
        echo json_encode([
            "status" => "success",
            "user" => $user
        ]);
    } else {
        echo json_encode([
            "status" => "wrong_password",
            "message" => "Password salah"
        ]);
    }
} else {
    echo json_encode([
        "status" => "not_found",
        "message" => "Email tidak ditemukan"
    ]);
}

$conn->close();
?>