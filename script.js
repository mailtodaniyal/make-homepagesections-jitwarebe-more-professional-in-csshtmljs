        document.addEventListener('DOMContentLoaded', function() {
            const mobileMenuButton = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');
            
            mobileMenuButton.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
            });

            const observerOptions = {
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            document.querySelectorAll('.fade-in, .slide-in').forEach(el => {
                observer.observe(el);
            });

            const sliderHandle = document.getElementById('slider-handle');
            const afterImage = document.querySelector('.after-image');
            const container = sliderHandle.parentElement;
            let isDragging = false;
            
            function updateSliderPosition(clientX) {
                const containerRect = container.getBoundingClientRect();
                let x = clientX - containerRect.left;
                
                x = Math.max(0, Math.min(x, containerRect.width));
                
                const percentage = (x / containerRect.width) * 100;
                afterImage.style.width = `${percentage}%`;
                sliderHandle.style.left = `${x}px`;
            }
            
            updateSliderPosition(container.offsetWidth / 2);
            
            sliderHandle.addEventListener('mousedown', function(e) {
                isDragging = true;
                sliderHandle.style.cursor = 'grabbing';
                e.preventDefault();
            });
            
            document.addEventListener('mousemove', function(e) {
                if (!isDragging) return;
                updateSliderPosition(e.clientX);
            });
            
            document.addEventListener('mouseup', function() {
                isDragging = false;
                sliderHandle.style.cursor = 'grab';
            });
            
            sliderHandle.addEventListener('touchstart', function(e) {
                isDragging = true;
                sliderHandle.style.cursor = 'grabbing';
                updateSliderPosition(e.touches[0].clientX);
                e.preventDefault();
            }, {passive: false});
            
            document.addEventListener('touchmove', function(e) {
                if (!isDragging) return;
                updateSliderPosition(e.touches[0].clientX);
                e.preventDefault();
            }, {passive: false});
            
            document.addEventListener('touchend', function() {
                isDragging = false;
                sliderHandle.style.cursor = 'grab';
            });
            
            window.addEventListener('resize', function() {
                const currentPercentage = parseFloat(afterImage.style.width) || 50;
                const containerWidth = container.offsetWidth;
                const newPosition = (currentPercentage / 100) * containerWidth;
                sliderHandle.style.left = `${newPosition}px`;
            });
        });
