// ---------- hamburger menu ----------
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
  
    if (hamburger && nav) {
      hamburger.addEventListener('click', () => {
        nav.classList.toggle('active');
  
        const expanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', (!expanded).toString());
      });
    }
  
    // init paper animation + button handlers after DOM is ready
    initPaperAnimation();
});
  
  
// ---------- helper ----------
const sleep = time => new Promise(resolve => setTimeout(resolve, time));

  
// ---------- custom element ----------
class TypeAsync extends HTMLSpanElement {
    get typeInterval () {
        const randomMs = 100 * Math.random();
        return randomMs < 50 ? 10 : randomMs;
    }
  
    async type (text) {
        for (let character of text) {
            this.innerText += character;
            await sleep(this.typeInterval);
        }
    }
    
    async delete (text) {
        for (let character of text) {
            this.innerText = this.innerText.slice(0, this.innerText.length - 1);
            await sleep(this.typeInterval);
        }
    }
}
  
customElements.define('type-async', TypeAsync, { extends: 'span' });
  
  
// ---------- typewriter for a specific span ----------
async function runPaperTypewriter (node) {
    if (!node) return;

    await sleep(500);              
    node.innerText = "";
    await node.type("your favorite characters are currently busy writing their letters to you.");
  
    while (true) {
        await sleep(2000);
        await node.type(" Check back at another time to see when they're complete.");
        await sleep(3000);
        await node.delete(" Check back at another time to see when they're complete.");
    }
}
  
  
// ---------- paper slide-out + trigger typing ----------
function initPaperAnimation() {
    const papers = document.querySelectorAll(".paper");
  
// initial position inside envelopes
papers.forEach((paper) => {
    gsap.set(paper, { 
        xPercent: -50,    
        yPercent: -50,
        x: -20,
        y: 120
    });
});
  
const openButtons = document.querySelectorAll(".open");

openButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const envelope = btn.closest(".envelope");
        const paper = envelope ? envelope.querySelector(".paper") : null;
        if (!paper) return;
        
        if (!paper.dataset.started) {
            paper.dataset.started = "true";
            const typeSpan = paper.querySelector("#paper-type");
            runPaperTypewriter(typeSpan);
        }
  
        gsap.to(paper, {
            yPercent: -215,
            duration: 0.8,
            ease: "power3.out"
        });
    });
});
}