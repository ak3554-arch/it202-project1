document.addEventListener("DOMContentLoaded", function() {
    var designers = [
        {first:"Mia", last:"Carter", id:"101", phone:"123-456-7890 x12", email:"mia@ll.com", pass:"!A1aa"},
        {first:"Noah", last:"Reed", id:"102", phone:"222-333-4444 x7", email:"noah@ll.com", pass:"#B2bb"},
        {first:"Ava", last:"Lopez", id:"103", phone:"333-444-5555 x44", email:"ava@ll.com", pass:"$C3cc"},
        {first:"Liam", last:"Patel", id:"104", phone:"444-555-6666 x9", email:"liam@ll.com", pass:"%D4dd"},
        {first:"Sophia", last:"Nguyen", id:"105", phone:"555-666-7777 x101", email:"soph@ll.com", pass:"&E5ee"},
        {first:"Ethan", last:"Jones", id:"106", phone:"666-777-8888 x3", email:"ethan@ll.com", pass:"*F6ff"},
        {first:"Isla", last:"Kim", id:"107", phone:"777-888-9999 x22", email:"isla@ll.com", pass:"@G7gg"},
        {first:"Mason", last:"Brown", id:"108", phone:"888-999-0000 x55", email:"mason@ll.com", pass:"^H8hh"},
        {first:"Emma", last:"Davis", id:"109", phone:"999-000-1111 x1", email:"emma@ll.com", pass:"(J9jj"},
        {first:"Oliver", last:"Wilson", id:"110", phone:"111-222-3333 x77", email:"oliv@ll.com", pass:")K0kk"}
    ];

    var pw = document.getElementById("password");
    var pwIcon = document.getElementById("pwIcon");
    var submitBtn = document.getElementById("submitBtn");

    // Safety check: if button is null, stop script and log error
    if (!submitBtn || !pwIcon) {
        console.error("Critical Error: submitBtn or pwIcon not found in HTML.");
        return;
    }

    pwIcon.onclick = function() {
        if (pw.type === "password") {
            pw.type = "text";
            pwIcon.innerHTML = "🙈";
        } else {
            pw.type = "password";
            pwIcon.innerHTML = "👁";
        }
    };

    submitBtn.onclick = function() {
        if (validateForm()) {
            verifyDesigner();
        }
    };

    function invalidField(field, msg) {
        alert(msg);
        field.classList.add("invalid");
        field.focus();
        return false;
    }

    function validateForm() {
        var firstName = document.getElementById("firstName");
        var lastName = document.getElementById("lastName");
        var phone = document.getElementById("phone");
        var designerId = document.getElementById("designerId");
        var email = document.getElementById("email");
        var password = document.getElementById("password");
        var confirmEmail = document.getElementById("confirmEmail");
        var transaction = document.getElementById("transaction");

        // Clear previous errors
        var inputs = document.querySelectorAll('input, select');
        inputs.forEach(i => i.classList.remove('invalid'));

        var nameRe = /^[A-Za-z]+$/;
        var idRe = /^\d{3}$/;
        // Improved regex to handle spaces more flexibly
        var phoneRe = /^\d{3}[- ]\d{3}[- ]\d{4}\s*(x|ext\.?)\s*\d+$/i;
        var emailRe = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,4}$/;
        var startsSpecialRe = /^[^A-Za-z0-9]/;
        var hasUpperRe = /[A-Z]/;
        var hasNumberRe = /\d/;

        if (firstName.value.trim() === "") return invalidField(firstName, "Enter first name.");
        if (!nameRe.test(firstName.value.trim())) return invalidField(firstName, "First name letters only.");

        if (lastName.value.trim() === "") return invalidField(lastName, "Enter last name.");
        if (!nameRe.test(lastName.value.trim())) return invalidField(lastName, "Last name letters only.");

        if (phone.value.trim() === "") return invalidField(phone, "Enter phone + extension.");
        if (!phoneRe.test(phone.value.trim())) return invalidField(phone, "Format: 123-456-7890 x123");

        if (designerId.value.trim() === "") return invalidField(designerId, "Enter ID.");
        if (!idRe.test(designerId.value.trim())) return invalidField(designerId, "ID must be 3 digits.");

        if (transaction.value === "") return invalidField(transaction, "Select transaction.");

        if (password.value.trim() === "") return invalidField(password, "Enter password.");
        if (password.value.length > 6) return invalidField(password, "Password max 6 characters.");
        if (!startsSpecialRe.test(password.value)) return invalidField(password, "Must start with a symbol.");
        if (!hasUpperRe.test(password.value)) return invalidField(password, "Needs an uppercase letter.");
        if (!hasNumberRe.test(password.value)) return invalidField(password, "Needs a number.");

        if (confirmEmail.checked) {
            if (email.value.trim() === "") return invalidField(email, "Email required when checked.");
            if (!emailRe.test(email.value.trim())) return invalidField(email, "Email format incorrect.");
        }

        return true;
    }

    function verifyDesigner() {
        var fn = document.getElementById("firstName").value.trim();
        var ln = document.getElementById("lastName").value.trim();
        var ph = document.getElementById("phone").value.trim();
        var did = document.getElementById("designerId").value.trim();
        var em = document.getElementById("email").value.trim();
        var pwVal = document.getElementById("password").value;
        var confirmEmail = document.getElementById("confirmEmail").checked;
        var trans = document.getElementById("transaction").value;

        var found = false;

        for (var i = 0; i < designers.length; i++) {
            var d = designers[i];
            if (d.first.toLowerCase() === fn.toLowerCase() &&
                d.last.toLowerCase() === ln.toLowerCase() &&
                d.id === did &&
                d.phone === ph &&
                d.pass === pwVal) {

                if (confirmEmail) {
                    if (d.email.toLowerCase() === em.toLowerCase()) {
                        found = true;
                        break;
                    }
                } else {
                    found = true;
                    break;
                }
            }
        }

        if (!found) {
            alert("Account cannot be found for: " + fn + " " + ln + "\nCheck ID, Phone, and Password match our records.");
        } else {
            alert("Welcome " + fn + " " + ln + "!\nTransaction: " + trans);
        }
    }
});