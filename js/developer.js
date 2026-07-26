// js/developer.js

document.addEventListener('DOMContentLoaded', () => {
    
    // ١. تایپکردنی ئۆتۆماتیکی (Typewriter Effect)
    const textElement = document.getElementById('typewriter');
    const words = ["پەرەپێدەری وێب", "دیزاینەری سیستم", "دروستکەری ئەپ"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            textElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            textElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(type, 2000); // ٢ چرکە دەوەستێت دوای نووسین
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 500);
        } else {
            setTimeout(type, isDeleting ? 50 : 100);
        }
    }
    type();

    // ٢. ژماردنی سەرکەوتوو (Counter Animation)
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        counter.innerText = '0';
        const updateCounter = () => {
            const target = +counter.getAttribute('data-target');
            const c = +counter.innerText;
            const increment = target / 200;

            if (c < target) {
                counter.innerText = `${Math.ceil(c + increment)}`;
                setTimeout(updateCounter, 10);
            } else {
                counter.innerText = target + "+"; // زیادکردنی نیشانەی پڵەس
            }
        };
        updateCounter();
    });

    // ٣. کاریگەری سێ ڕەهەندی بۆ کارتەکان (3D Tilt Effect)
    const cards = document.querySelectorAll('.tilt-effect');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // دۆزینەوەی ناوەڕاست
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // هاوکێشەی سوڕانەوە
            const rotateX = ((y - centerY) / centerY) * -10; // -10 پلە
            const rotateY = ((x - centerX) / centerX) * 10;   // 10 پلە

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        // گەڕانەوە بۆ شوێنی خۆی کاتێک ماوس دەچێتە دەرەوە
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`;
        });
    });
});