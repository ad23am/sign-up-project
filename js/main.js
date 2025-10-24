function validate() {
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("con").value;
    var result = document.getElementById("result");
    var success = email.value

    if (user == "" && email == "" && pass == "" && confirm == "") {
        result.innerHTML = "enter any valid date";
        result.style.backgroundColor = "#a7497e"
        result.style.color = "white"
        result.style.transition = "2s"
        result.style.padding = "4px"
        result.style.margin = "4px"
        return false;
    } else
    if (user.length < 5 || user.length > 15) {
        result.innerHTML = "invalid user name";
        result.style.backgroundColor = "#a7497e"
        result.style.color = "white"
        result.style.transition = "2s"
        result.style.padding = "4px"
        result.style.margin = "4px"
        return false;
    } else if (email.indexOf("@") == -1) {
        result.innerHTML = "enter valid email";
        result.style.backgroundColor = "#a7497e"
        result.style.color = "white"
        result.style.transition = "2s"
        result.style.padding = "4px"
        result.style.margin = "4px"
        return false;
    } else if (pass.length < 8 || pass.length > 15) {
        result.innerHTML = "enter valid password";
        result.style.backgroundColor = "#a7497e"
        result.style.color = "white"
        result.style.transition = "2s"
        result.style.padding = "4px"
        result.style.margin = "4px"
        return false;
    } else if (pass != confrim) {
        result.innerHTML = "enter valid password";
        result.style.backgroundColor = "#a7497e"
        result.style.color = "white"
        result.style.transition = "2s"
        result.style.padding = "4px"
        result.style.margin = "4px"
        return false;
    }
}
document.getElementById("userEmail").innerHTML = userEmail