function Check(){
    let mk = document.getElementById("inputText").value;
    if (mk === "123456") {
        alert("Đăng nhập thành công!");
    } else {
        alert("Sai mật khẩu, vui lòng thử lại.");
    }
}