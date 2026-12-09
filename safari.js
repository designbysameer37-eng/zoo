document.addEventListener("DOMContentLoaded", function () {
    const bookingForm = document.getElementById("bookingForm");
    const confirmationModal = document.getElementById("confirmationModal");
    const closeBtn = document.getElementById("closeBtn");
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault(); 

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const date = document.getElementById("date").value.trim();
        const time = document.getElementById("time").value;

        if (!name || !email || !phone || !date || !time) {
            alert("⚠️ Please fill in all fields before submitting.");
            return;
        }

        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            alert("⚠️ Please select a future date for your safari visit.");
            return;
        }

        const phonePattern = /^[0-9]{10,12}$/;
        if (!phonePattern.test(phone)) {
            alert("⚠️ Please enter a valid phone number (10-12 digits).");
            return;
        }

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!emailPattern.test(email)) {
            alert("⚠️ Please enter a valid email address.");
            return;
        }

        confirmationModal.style.display = "flex";

        bookingForm.reset();
    });

    closeBtn.addEventListener("click", function () {
        confirmationModal.style.display = "none";
    });

    window.addEventListener("click", function (event) {
        if (event.target === confirmationModal) {
            confirmationModal.style.display = "none";
        }
    });
});
