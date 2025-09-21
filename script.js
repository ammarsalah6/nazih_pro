
        // كود JavaScript للصفحة
        
        // تبديل تبويبات الفئات
        const categoryTabs = document.querySelectorAll('.category-tab');
        const categoryContents = document.querySelectorAll('.category-content');
        
        categoryTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.getAttribute('data-target');
                
                // إزالة النشاط من جميع التبويبات والمحتويات
                categoryTabs.forEach(t => t.classList.remove('active'));
                categoryContents.forEach(c => c.classList.remove('active'));
                
                // إضافة النشاط للتبويب والمحتوى المحدد
                tab.classList.add('active');
                document.getElementById(target).classList.add('active');
            });
        });
        
        // إضافة منتجات إلى السلة
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        const cartCount = document.querySelector('.cart-count');
        const cartIcon = document.getElementById('cartIcon');
        const cartModal = document.getElementById('cartModal');
        const closeCart = document.querySelector('.close-cart');
        const cartItems = document.querySelector('.cart-items');
        const cartTotal = document.querySelector('.cart-total span:last-child');
        
        let cart = [];
        let count = 0;
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', () => {
                const productCard = button.closest('.product-card');
                const productName = productCard.querySelector('h3').textContent;
                const productPrice = parseFloat(productCard.querySelector('.product-price').textContent);
                const productImage = productCard.querySelector('img').src;
                
                // التحقق إذا كان المنتج موجودًا بالفعل في السلة
                const existingItem = cart.find(item => item.name === productName);
                
                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    cart.push({
                        name: productName,
                        price: productPrice,
                        image: productImage,
                        quantity: 1
                    });
                }
                
                count++;
                cartCount.textContent = count;
                
                // تحديث واجهة السلة
                updateCart();
                
                // تأثير عند الإضافة
                button.textContent = 'تمت الإضافة';
                button.style.background = '#2ecc71';
                
                setTimeout(() => {
                    button.textContent = 'أضف إلى السلة';
                    button.style.background = '#d4a76a';
                }, 1500);
            });
        });
        
        // فتح وإغلاق سلة التسوق
        cartIcon.addEventListener('click', () => {
            cartModal.style.display = 'flex';
        });
        
        closeCart.addEventListener('click', () => {
            cartModal.style.display = 'none';
        });
        
        // تحديث محتويات سلة التسوق
        function updateCart() {
            cartItems.innerHTML = '';
            let total = 0;
            
            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const cartItem = document.createElement('div');
                cartItem.classList.add('cart-item');
                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" width="50" height="50">
                    <div class="item-info">
                        <h4>${item.name}</h4>
                        <div class="product-price">${item.price} جنيه</div>
                    </div>
                    <div class="item-actions">
                        <span class="remove-item" data-index="${index}"><i class="fas fa-trash"></i></span>
                        <button class="quantity-btn minus" data-index="${index}">-</button>
                        <span class="item-quantity">${item.quantity}</span>
                        <button class="quantity-btn plus" data-index="${index}">+</button>
                    </div>
                `;
                
                cartItems.appendChild(cartItem);
            });
            
            cartTotal.textContent = `${total} جنيه`;
            
            // إضافة事件المعالجين للأزرار الجديدة
            document.querySelectorAll('.remove-item').forEach(button => {
                button.addEventListener('click', () => {
                    const index = button.getAttribute('data-index');
                    count -= cart[index].quantity;
                    cartCount.textContent = count;
                    cart.splice(index, 1);
                    updateCart();
                });
            });
            
            document.querySelectorAll('.quantity-btn.minus').forEach(button => {
                button.addEventListener('click', () => {
                    const index = button.getAttribute('data-index');
                    if (cart[index].quantity > 1) {
                        cart[index].quantity--;
                        count--;
                        cartCount.textContent = count;
                        updateCart();
                    }
                });
            });
            
            document.querySelectorAll('.quantity-btn.plus').forEach(button => {
                button.addEventListener('click', () => {
                    const index = button.getAttribute('data-index');
                    cart[index].quantity++;
                    count++;
                    cartCount.textContent = count;
                    updateCart();
                });
            });
        }
        
        // التحكم في فتح وإغلاق الشات
        const chatButton = document.querySelector('.chat-button');
        const chatBox = document.querySelector('.chat-box');
        const closeChat = document.querySelector('.close-chat');
        
        chatButton.addEventListener('click', () => {
            chatBox.style.display = chatBox.style.display === 'block' ? 'none' : 'block';
        });
        
        closeChat.addEventListener('click', () => {
            chatBox.style.display = 'none';
        });
        
        // إرسال رسالة في الشات
        const chatInput = document.querySelector('.chat-input input');
        const chatSendButton = document.querySelector('.chat-input button');
        const chatMessages = document.querySelector('.chat-messages');
        
        chatSendButton.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
        
        function sendMessage() {
            const message = chatInput.value.trim();
            if (message !== '') {
                const messageElement = document.createElement('div');
                messageElement.classList.add('message', 'sent');
                messageElement.textContent = message;
                chatMessages.appendChild(messageElement);
                
                // مسح حقل الإدخال
                chatInput.value = '';
                
                // تمرير إلى أسفل المحادثة
                chatMessages.scrollTop = chatMessages.scrollHeight;
                
                // محاكاة رد الدعم
                setTimeout(() => {
                    const responseElement = document.createElement('div');
                    responseElement.classList.add('message', 'received');
                    responseElement.textContent = 'شكرًا على رسالتك. كيف يمكنني مساعدتك؟';
                    chatMessages.appendChild(responseElement);
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                }, 1000);
            }
        }
        
        // تحريك العروض الخاصة
        const offerSlides = document.querySelectorAll('.offer-slide');
        const dots = document.querySelectorAll('.dot');
        let currentSlide = 0;
        
        function showSlide(n) {
            offerSlides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            offerSlides[n].classList.add('active');
            dots[n].classList.add('active');
            currentSlide = n;
        }
        
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const slideIndex = parseInt(dot.getAttribute('data-slide'));
                showSlide(slideIndex);
            });
        });
        
        // تحريك العروض تلقائيًا كل 5 ثوان
        setInterval(() => {
            currentSlide = (currentSlide + 1) % offerSlides.length;
            showSlide(currentSlide);
        }, 5000);
        
        // معالجة إرسال نموذج الطلب
        const orderForm = document.getElementById('orderForm');
        
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;
            
            alert(`شكرًا لك ${name}!
            تم استلام طلبك وسنتصل بك على الرقم ${phone} لتأكيد التفاصيل.
            سيتم التوصيل إلى العنوان: ${address}`);
            
            orderForm.reset();
        });
    