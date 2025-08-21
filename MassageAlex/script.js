/* script.js */

// År i sidfoten
document.getElementById("year").textContent = new Date().getFullYear();

// Mobilmeny
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
if (toggle) {
    toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
}

// Smooth scroll för interna länkar
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
        const id = a.getAttribute("href");
        const target = document.querySelector(id);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({behavior:"smooth", block:"start"});
            nav?.classList?.remove("open");
            toggle?.setAttribute("aria-expanded", "false");
        }
    });
});

// Enkel validering & demo-”skicka”
const form = document.getElementById("booking-form");
const toast = document.getElementById("toast");

function showToast(message, ms = 3200){
    toast.textContent = message;
    toast.hidden = false;
    setTimeout(() => { toast.hidden = true; toast.textContent=""; }, ms);
}

function setError(input, message=""){
    const field = input.closest(".field");
    const small = field?.querySelector("small.error");
    if (small) small.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
}

form?.addEventListener("submit", e => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());
    let ok = true;

    // Rensa tidigare fel
    form.querySelectorAll(".field").forEach(f => {
        const small = f.querySelector("small.error");
        if (small) small.textContent = "";
        f.querySelectorAll("[aria-invalid='true']").forEach(el => el.setAttribute("aria-invalid","false"));
    });

    // Grundvalidering
    if (!data.name || data.name.trim().length < 2) {
        setError(form.elements.name, "Ange ditt namn.");
        ok = false;
    }
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        setError(form.elements.email, "Ange en giltig e-post.");
        ok = false;
    }
    if (!data.service) {
        setError(form.elements.service, "Välj behandling.");
        ok = false;
    }
    if (!data.duration) {
        setError(form.elements.duration, "Välj längd.");
        ok = false;
    }

    if (!ok) {
        showToast("Kontrollera markerade fält.");
        return;
    }

    // Här kan du koppla på ett riktigt backend/anmälningsflöde
    // t.ex. fetch('/api/bokning', { method:'POST', body: JSON.stringify(data) ... })

    console.log("Bokningsförfrågan:", data);
    form.reset();
    showToast("Tack! Din förfrågan är skickad. Vi återkommer snarast.");
});