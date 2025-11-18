const backToTop = document.getElementById('backToTop');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ 
                top: 0, 
                behavior: 'smooth' 
            });
        });
        const button = document.querySelector('.newsletter-form button');
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            this.appendChild(ripple);
            const x = e.clientX - e.target.offsetLeft;
            const y = e.clientY - e.target.offsetTop;
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            setTimeout(() => ripple.remove(), 600);
        });


        //thanks for watching 
        //still have any questions?
        //leave it in comments or contact with me via linkedIn or instagram
        