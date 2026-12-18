document.addEventListener('DOMContentLoaded', function () {
    const addItemBtn = document.getElementById('addItemBtn');
    const addItemModal = document.getElementById('addItemModal');
    const closeModalBtn = document.querySelector('#addItemModal .close');
    const addItemForm = document.getElementById('addItemForm');
  
    addItemBtn.addEventListener('click', () => {
      addItemModal.style.display = 'block';
    });
  
    closeModalBtn.addEventListener('click', () => {
      addItemModal.style.display = 'none';
    });
  
    window.onclick = function (event) {
      if (event.target == addItemModal) {
        addItemModal.style.display = 'none';
      }
    }
  
    const products = [
      {
        name: "Organic Honey",
        farm: "Busy Bee Apiary",
        price: "250RS/jar",
        stock: "24 jars",
        image: "honey.jpg"
      }, {
        name: "Organic Tomatoes",
        farm: "Sunshine Valley Farm",
        price: "30Rs/kg",
        stock: "38kgs",
        image: "tomato.jpg"
      }, {
        name: "Fresh Cabbage",
        farm: "Geervan's Cabbage Farms",
        price: "60Rs/kg",
        stock: "38kgs",
        image: "cabbage.jpg"
      }, {
        name: "Eggs",
        farm: "Happy Hen Homestead",
        price: "80RS/dozen",
        stock: "32 dozen",
        image: "eggs.jpg"
      }, {
        name: "Fresh Carrots",
        farm: "Golden Fields Farm",
        price: "45Rs/kg",
        stock: "120kgs",
        image: "carrot.jpg"
      }, {
        name: "Apples",
        farm: "Green Pastures Ranch",
        price: "300RS/packet",
        stock: "Limited",
        image: "apples.jpg"
      }
    ];
  
    addItemForm.addEventListener('submit', (event) => {
      event.preventDefault();
  
      const name = document.getElementById('itemName').value;
      const farm = document.getElementById('itemFarm').value;
      const price = document.getElementById('itemPrice').value;
      const stock = document.getElementById('itemStock').value;
      const fileInput = document.getElementById('itemImage');
      const file = fileInput.files[0];
  
      if (file) {
        const reader = new FileReader();
  
        reader.onload = function (e) {
          const imageData = e.target.result;
  
          const newItem = {name, farm, price, stock, image: imageData};
          products.push(newItem);
  
          addItemForm.reset();
          addItemModal.style.display = 'none';
          displayProducts(products);
        }
  
        reader.readAsDataURL(file);
      } else {
        // Handle case where no file is selected
        alert('Please select an image file.');
      }
    });
  
    function displayProducts(products) {
      const productGrid = document.getElementById('product-grid');
      productGrid.innerHTML = ''; // Clear existing products
  
      products.forEach(product => {
        const productHTML = `
                  <div class="swiper-slide box">
                      <img src="${product.image}" alt="${product.name}" />
                      <h3>${product.name}</h3>
                      <div class="price">${product.farm} ${product.price} <br> In stock: ${product.stock}</div>
                      <div class="stars">
                          <i class="fas fa-star"></i>
                          <i class="fas fa-star"></i>
                          <i class="fas fa-star"></i>
                          <i class="fas fa-star"></i>
                          <i class="fas fa-star-half-alt"></i>
                      </div>
                      <a href="#" class="btn">add to cart</a>
                  </div>
              `;
        productGrid.innerHTML += productHTML;
      });
  
      // Reinitialize Swiper after updating productGrid
      var swiper = new Swiper(".product-slider", {
        loop: true,
        spaceBetween: 20,
        autoplay: {
          delay: 7500,
          disableOnInteraction: false,
        },
        centeredSlides: true,
        breakpoints: {
          0: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1020: {
            slidesPerView: 3,
          },
        },
      });
    }
  
    // Initial display of products
    displayProducts(products);
  });