/*
  form.js
  Handles the Contact Us form on forms.html.

  AI-GENERATED: This JavaScript was written by Claude (Anthropic's AI assistant).
*/

document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    if (!form) {
        return;
    }

    // Create a message area right after the form to show errors or a thank-you note
    const message = document.createElement("p");
    message.id = "form-message";
    message.setAttribute("role", "status");
    form.after(message);

    form.addEventListener("submit", function (event) {
        // Stop the browser from leaving the page
        event.preventDefault();

        // Read what the visitor typed
        const name = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const inquiry = form.querySelector('input[name="inquiry"]:checked');
        const comment = document.getElementById("sugg").value.trim();

        // Check every field is filled in
        const missing = [];
        if (name === "") {
            missing.push("your full name");
        }
        if (email === "" || !email.includes("@") || !email.includes(".")) {
            missing.push("a valid email");
        }
        if (!inquiry) {
            missing.push("an inquiry type");
        }
        if (comment === "") {
            missing.push("a comment");
        }

        // Something is missing: show which fields need fixing
        if (missing.length > 0) {
            message.textContent = "Please add " + joinWords(missing) + ".";
            message.className = "form-error";
            return;
        }

        // Everything is filled in: say thank you and clear the form
        const inquiryType = inquiry.parentElement.textContent.trim();
        message.textContent = "Thank you, " + name + "! Your message (" + inquiryType +
            ") has been received. We'll reply to " + email + " soon.";
        message.className = "form-success";
        form.reset();
    });

    // Turns ["a", "b", "c"] into "a, b and c"
    function joinWords(items) {
        if (items.length === 1) {
            return items[0];
        }
        return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
    }
});
