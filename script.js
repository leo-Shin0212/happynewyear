
document.addEventListener("DOMContentLoaded", () => {

    // Reveal elements on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    document.querySelectorAll(".reveal").forEach(element => {
        observer.observe(element);
    });


    // Riddle answer
    const answerBtn = document.getElementById("answerBtn");
    const answer = document.getElementById("answer");

    if (answerBtn) {
        answerBtn.addEventListener("click", () => {
            answer.style.display = "block";
            answerBtn.style.display = "none";

            answer.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });
    }


    // Final secret
    const finalBtn = document.getElementById("finalBtn");
    const secret = document.getElementById("secret");

    if (finalBtn) {
        finalBtn.addEventListener("click", () => {
            secret.style.display = "block";
            finalBtn.style.display = "none";

            secret.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });
    }


    // Smooth transitions between pages
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
        link.addEventListener("click", event => {

            const destination = link.getAttribute("href");

            if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.button !== 0
            ) return;

            event.preventDefault();

            document.body.classList.add("leaving");

            setTimeout(() => {
                window.location.href = destination;
            }, 400);
        });
    });

});
