document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("my-form-status");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            const data = new FormData(event.target);

            fetch(event.target.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    status.innerHTML = "Thanks! Your message has been sent.";
                    status.style.display = "block";
                    status.style.color = "#d4a373"; 
                    form.reset();
                    // Hide message after 3.8 seconds
                    setTimeout(() => { status.style.display = "none"; }, 3800);
                } else {
                    response.json().then(data => {
                        if (Object.hasOwn(data, 'errors')) {
                            status.innerHTML = data["errors"].map(error => error["message"]).join(", ");
                        } else {
                            status.innerHTML = "Oops! There was a problem submitting your form.";
                        }
                        status.style.display = "block";
                        status.style.color = "red";
                    });
                }
            }).catch(error => {
                status.innerHTML = "Oops! There was a problem submitting your form.";
                status.style.display = "block";
                status.style.color = "red";
            });
        });
    }
});