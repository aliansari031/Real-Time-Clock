// 1. Cursor Follower
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1
    });
});

// 2. Entrance Animation
window.onload = () => {
    const tl = gsap.timeline();

    tl.from("header", { y: -100, opacity: 0, duration: 1.2, ease: "expo.out" })
      .from(".reveal", { y: 100, opacity: 0, duration: 1.5, ease: "expo.out" }, "-=1")
      .from(".product-card", { 
          y: 50, 
          opacity: 0, 
          stagger: 0.1, 
          duration: 1.2, 
          ease: "power4.out" 
      }, "-=1");
};

// 3. Scroll Reveal for Footer
gsap.registerPlugin(ScrollTrigger);

gsap.from("footer", {
    scrollTrigger: {
        trigger: "footer",
        start: "top bottom",
    },
    opacity: 0,
    y: 50,
    duration: 1.5
});

// 4. Cart Interaction (Simple)
let count = 0;
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        count++;
        document.querySelector('.cart-status').innerText = `Bag (${count})`;
        
        // Button feedback
        gsap.to(btn, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 });
    });
});