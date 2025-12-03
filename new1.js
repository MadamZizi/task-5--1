
        document.addEventListener('DOMContentLoaded', function() {
            const burgerMenu = document.getElementById('burgerMenu');
            const navMenu = document.getElementById('navMenu');
            
         
            burgerMenu.addEventListener('click', function() {
                burgerMenu.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
            
        
            const menuLinks = document.querySelectorAll('.nav-menu a');
            menuLinks.forEach(link => {
                link.addEventListener('click', function() {
                    burgerMenu.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
            
           
            document.addEventListener('click', function(event) {
                if (!burgerMenu.contains(event.target) && 
                    !navMenu.contains(event.target) && 
                    navMenu.classList.contains('active')) {
                    burgerMenu.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });

            menuLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId.startsWith('#')) {
                        const targetElement = document.querySelector(targetId);
                        if (targetElement) {
                            window.scrollTo({
                                top: targetElement.offsetTop - 70,
                                behavior: 'smooth'
                            });
                        }
                    }
                });
            });
        });