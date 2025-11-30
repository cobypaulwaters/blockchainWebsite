document.addEventListener("DOMContentLoaded", (event) => {
    // Animate the navigation bar sliding down and fading in

        gsap.to("nav", { 
        duration: 0.8, // animation duration in seconds
        y: 0, // final position
        opacity: 1, // final opacity
        delay: 0.2, // slight delay before animation starts
        ease: "power2.out" // easing function for smooth effect
    });

    gsap.registerPlugin(ScrollTrigger, SplitText);



    // Membership Options Title Animation
    const titleElement= document.querySelector(".membership-options-title h1"); 
       if (titleElement) { 
        // Split h1 text into words
        let splitTitle = new SplitText(titleElement, { type: "words" });

        // Animate each word 
        gsap.from(splitTitle.words, { 
            opacity: 0, 
            x: 50, 
            duration: 0.8, 
            stagger: 0.1, 
            ease: "power2.out", 
            scrollTrigger: { 
                trigger: titleElement, 
                start: "top 80%", // animation starts when the title is 80% from the top of the viewport
                once: true // animation occurs only once 
            } 
        }); 
    }



});

gsap.from(".hero-content > *", { 
    opacity: 0,
    y: 50, //start 50px below 
    duration: 0.8, 
    delay: 1.0, 
    stagger: 0.2, //stagger the animation of child elements
    ease: "power3.out"
});

gsap.from(".hero-3d-model", { 
    opacity: 0,
    scale: 0.8, //start slightly smaller
    duration: 1.5, 
    delay: 1.5, 
    ease: "power3.out"
});

