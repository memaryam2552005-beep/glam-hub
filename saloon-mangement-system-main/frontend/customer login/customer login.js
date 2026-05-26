<script>

/* ===== LOGIN ===== */
function login(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    if(name === "" || email === "" || phone === ""){
        alert("Please fill all fields!");
    }
    else{
        alert("Login Successful ✅");
    }
}

/* ===== SIGNUP ===== */
function signup(){
    alert("Redirecting to Sign Up Page...");
}

</script>