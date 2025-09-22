// ShipDecKK - Main JavaScript File

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animate hamburger to X
        const bars = document.querySelectorAll('.bar');
        bars.forEach(bar => bar.classList.toggle('active'));
        
        if (navMenu.classList.contains('active')) {
          document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
        } else {
          document.body.style.overflow = ''; // Re-enable scrolling when menu is closed
        }
      });
      
      // Close menu when clicking outside
      document.addEventListener('click', function(event) {
        if (!event.target.closest('nav') && navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          document.body.style.overflow = '';
          
          const bars = document.querySelectorAll('.bar');
          bars.forEach(bar => bar.classList.remove('active'));
        }
      });
    }
    
    // Add active class to current page in navigation
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
      const linkPath = link.getAttribute('href');
      
      // Check if the current page matches the link or if we're on the home page
      if (currentLocation.includes(linkPath) && linkPath !== 'index.html') {
        link.classList.add('active');
      } else if (currentLocation.endsWith('/') && linkPath === 'index.html') {
        link.classList.add('active');
      }
    });
    
    // Gallery page filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterButtons.length > 0 && galleryItems.length > 0) {
      filterButtons.forEach(button => {
        button.addEventListener('click', () => {
          // Remove active class from all buttons
          filterButtons.forEach(btn => btn.classList.remove('active'));
          
          // Add active class to clicked button
          button.classList.add('active');
          
          const filterValue = button.getAttribute('data-filter');
          
          // Show/hide gallery items based on filter
          galleryItems.forEach(item => {
            if (filterValue === 'all' || item.classList.contains(filterValue)) {
              item.style.display = 'block';
            } else {
              item.style.display = 'none';
            }
          });
        });
      });
    }
    
    // Form validation for subscription page
    const subscribeForm = document.getElementById('subscribe-form');
    
    if (subscribeForm) {
      subscribeForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Get form fields
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const confirmPasswordInput = document.getElementById('confirm-password');
        const ageInput = document.getElementById('age');
        const termsCheckbox = document.getElementById('terms');
        
        // Get interest checkboxes
        const luxuryYachtsCheckbox = document.getElementById('luxury-yachts');
        const cargoShipsCheckbox = document.getElementById('cargo-ships');
        const luxuryLinersCheckbox = document.getElementById('luxury-liners');
        
        // Reset previous error messages
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => error.textContent = '');
        
        // Remove dynamically added error messages
        const dynamicErrors = document.querySelectorAll('.interests-error, .terms-error');
        dynamicErrors.forEach(error => {
          if (error.parentNode) {
            error.parentNode.removeChild(error);
          }
        });
        
        let isValid = true;
        
        // Validation 1: Name validation (must be at least 3 characters)
        if (nameInput.value.trim().length < 3) {
          document.getElementById('name-error').textContent = 'Name must be at least 3 characters long';
          isValid = false;
        }
        
        // Validation 2: Email validation (must contain @ and .)
        if (emailInput.value.indexOf('@') === -1 || emailInput.value.indexOf('.') === -1) {
          document.getElementById('email-error').textContent = 'Email must contain "@" and "."';
          isValid = false;
        }
        
        // Validation 3: Password validation (must contain uppercase, numeric/symbol, and be at least 8 characters)
        let hasUpperCase = false;
        let hasNumericOrSymbol = false;
        
        if (passwordInput.value.length < 8) {
          document.getElementById('password-error').textContent = 'Password must be at least 8 characters long';
          isValid = false;
        } else {
          // Check for uppercase
          for (let i = 0; i < passwordInput.value.length; i++) {
            const char = passwordInput.value.charAt(i);
            if (char >= 'A' && char <= 'Z') {
              hasUpperCase = true;
            }
            // Check for numeric or symbol (not a letter)
            if ((char >= '0' && char <= '9') || 
                ((char < 'a' || char > 'z') && (char < 'A' || char > 'Z'))) {
              hasNumericOrSymbol = true;
            }
          }
          
          if (!hasUpperCase || !hasNumericOrSymbol) {
            document.getElementById('password-error').textContent = 'Password must contain uppercase letter and at least one number or symbol';
            isValid = false;
          }
        }
        
        // Validation 4: Password confirmation
        if (passwordInput.value !== confirmPasswordInput.value) {
          document.getElementById('confirm-password-error').textContent = 'Passwords do not match';
          isValid = false;
        }
        
        // Validation 5: Age validation (must be greater than 18)
        const age = parseInt(ageInput.value);
        if (isNaN(age) || age <= 18) {
          document.getElementById('age-error').textContent = 'You must be older than 18 years';
          isValid = false;
        }
        
        // Validation 6: At least one interest must be selected
        if (!luxuryYachtsCheckbox.checked && !cargoShipsCheckbox.checked && !luxuryLinersCheckbox.checked) {
          // Create or use an existing error message element
          let interestsError = document.querySelector('.interests-error');
          if (!interestsError) {
            interestsError = document.createElement('div');
            interestsError.className = 'error-message interests-error';
            luxuryLinersCheckbox.parentNode.parentNode.parentNode.appendChild(interestsError);
          }
          interestsError.textContent = 'Please select at least one interest';
          isValid = false;
        }
        
        // Validation 7: Terms must be checked
        if (!termsCheckbox.checked) {
          // Create or use an existing error message element
          let termsError = document.querySelector('.terms-error');
          if (!termsError) {
            termsError = document.createElement('div');
            termsError.className = 'error-message terms-error';
            termsCheckbox.parentNode.appendChild(termsError);
          }
          termsError.textContent = 'You must agree to the Terms and Conditions';
          isValid = false;
        }
        
        // If form is valid, show success message
        if (isValid) {
          const formContainer = document.querySelector('.subscribe-form');
          formContainer.innerHTML = `
            <div class="success-message">
              <h3>Thank You for Subscribing!</h3>
              <p>Welcome aboard, ${nameInput.value}! You have successfully subscribed to ShipDecKK updates.</p>
              <p>We'll send the latest news and exclusive offers to your email: ${emailInput.value}</p>
            </div>
          `;
        }
      });
    }
    
    // Animate numbers in achievements section
    const achievementNumbers = document.querySelectorAll('.achievement-number');
    
    if (achievementNumbers.length > 0) {
      const animateNumbers = () => {
        achievementNumbers.forEach(number => {
          const target = parseInt(number.getAttribute('data-target'));
          const duration = 2000; // 2 seconds
          const increment = target / (duration / 16); // 60fps
          
          let current = 0;
          const updateNumber = () => {
            current += increment;
            if (current < target) {
              number.textContent = Math.floor(current);
              requestAnimationFrame(updateNumber);
            } else {
              number.textContent = target;
            }
          };
          
          updateNumber();
        });
      };
      
      // Use Intersection Observer to trigger animation when in view
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateNumbers();
            observer.unobserve(entry.target);
          }
        });
      });
      
      // Observe the first achievement number
      if (achievementNumbers[0]) {
        observer.observe(achievementNumbers[0]);
      }
    }
  });
  
  // Add smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Close mobile menu if open
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu && navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          document.body.style.overflow = '';
        }
      }
    });
  });
  
  // Add animation to bars in mobile menu
  document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
      .bar.active:nth-child(1) {
        transform: translateY(9px) rotate(45deg);
      }
      
      .bar.active:nth-child(2) {
        opacity: 0;
      }
      
      .bar.active:nth-child(3) {
        transform: translateY(-9px) rotate(-45deg);
      }
    `;
    document.head.appendChild(style);
  });

// Function to update main image when clicking thumbnails
function updateMainImage(src) {
    document.getElementById('mainShipImage').src = src;
}

// Ship Details Page Functionality
document.addEventListener('DOMContentLoaded', function() {
  // Check if we're on the ship details page
  if (window.location.pathname.includes('ship-detail.html')) {
    // Get the ship ID from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const shipId = urlParams.get('id');

    // Ship data object
    const shipData = {
      'azure-dream': {
        name: 'Azure Dream',
        price: '$3,500,000',
        type: 'Luxury Yacht',
        description: 'Experience the epitome of maritime luxury aboard the Azure Dream. This stunning 120-foot masterpiece seamlessly combines elegance with cutting-edge technology. The yacht features five meticulously designed cabins, each offering a unique blend of comfort and sophistication. The expansive sun deck, complete with a premium jacuzzi, provides the perfect setting for both relaxation and entertainment.',
        specs: {
          length: '120 feet (36.6 meters)',
          beam: '25 feet (7.62 meters)',
          draft: '6.2 feet (1.89 meters)',
          yearBuilt: '2019',
          maxSpeed: '25 knots',
          cruisingSpeed: '18 knots',
          passengerCapacity: '8'
        },
        features: [
          'Five luxurious cabins with Italian marble en-suite bathrooms',
          'Expansive sun deck with premium jacuzzi and lounging area',
          'State-of-the-art Dolby Atmos entertainment system',
          'Professional-grade gourmet kitchen with wine cellar',
          'Advanced Garmin navigation system with redundant backup',
          'Zero-speed stabilization system for ultimate comfort'
        ],
        image: '../Asset/Fleet Picture/Yacht - Azure Dream.jpeg'
      },
      'ocean-sapphire': {
        name: 'Ocean Sapphire',
        price: '$4,200,000',
        type: 'Luxury Yacht',
        description: 'The Ocean Sapphire redefines luxury yachting with its breathtaking 140-foot design. This floating paradise features six opulent cabins, each a private sanctuary of comfort. The yacht\'s crowning glory is its infinity pool that seems to merge with the horizon. The helipad ensures convenient access, while the professional-grade kitchen caters to the most discerning palates. With multiple entertainment zones and state-of-the-art amenities, the Ocean Sapphire promises an unparalleled maritime experience.',
        specs: {
          length: '140 feet (42.7 meters)',
          beam: '28 feet (8.53 meters)',
          draft: '7.0 feet (2.13 meters)',
          yearBuilt: '2020',
          maxSpeed: '28 knots',
          cruisingSpeed: '20 knots',
          passengerCapacity: '12'
        },
        features: [
          'Six luxurious cabins with panoramic ocean views',
          'Infinity pool with integrated heating system',
          'CAA-certified helipad with safety lighting',
          'Professional kitchen with Gaggenau appliances',
          'Multiple entertainment areas with smart control systems',
          'Advanced Seakeeper stabilization system'
        ],
        image: '../Asset/Fleet Picture/Yacht - Ocean Sapphire.jpg'
      },
      'royal-voyager': {
        name: 'Royal Voyager',
        price: '$5,800,000',
        type: 'Luxury Yacht',
        description: 'Step into a world of unmatched luxury aboard the Royal Voyager. This majestic 160-foot yacht represents the pinnacle of maritime engineering and design. With seven meticulously crafted cabins, a state-of-the-art cinema room, and a professional-grade gym, every aspect of this vessel is designed for the ultimate luxury experience. The multiple entertainment areas and premium sound system create the perfect ambiance for both intimate gatherings and grand celebrations.',
        specs: {
          length: '160 feet (48.8 meters)',
          beam: '30 feet (9.14 meters)',
          draft: '7.5 feet (2.29 meters)',
          yearBuilt: '2023',
          maxSpeed: '30 knots',
          cruisingSpeed: '22 knots',
          passengerCapacity: '16'
        },
        features: [
          'Seven luxurious cabins with en-suite bathrooms',
          'Private cinema room with 4K projection system',
          'Fully equipped gym with ocean views',
          'Multiple entertainment areas with premium finishes',
          'Advanced navigation and safety systems',
          'Premium Bowers & Wilkins sound system throughout'
        ],
        image: '../Asset/Fleet Picture/Yacht - Royal Voyager.jpg'
      },
      'pacific-trader': {
        name: 'Pacific Trader',
        price: '$12,500,000',
        type: 'Cargo Ship',
        description: 'The Pacific Trader sets new standards in commercial maritime efficiency. This robust 200-foot cargo vessel combines impressive 15,000-ton capacity with cutting-edge navigation systems and eco-friendly engines. The advanced cargo handling systems and automated loading equipment ensure swift and secure operations, while the modern crew quarters provide comfort during long voyages. Built for reliability and performance, this vessel is ideal for demanding commercial operations.',
        specs: {
          length: '200 feet (61 meters)',
          beam: '35 feet (10.7 meters)',
          draft: '12 feet (3.66 meters)',
          yearBuilt: '2018',
          maxSpeed: '20 knots',
          cruisingSpeed: '15 knots',
          cargoCapacity: '15,000 tons'
        },
        features: [
          'Advanced cargo handling systems with real-time monitoring',
          'State-of-the-art navigation equipment with redundant systems',
          'Fuel-efficient engine design with emission controls',
          'Modern crew quarters with entertainment facilities',
          'Enhanced safety features with emergency response systems',
          'Automated loading/unloading systems with precision control'
        ],
        image: '../Asset/Fleet Picture/Cargo - Pacific Trader.jpg'
      },
      'global-carrier': {
        name: 'Global Carrier',
        price: '$18,900,000',
        type: 'Cargo Ship',
        description: 'The Global Carrier represents the future of cargo shipping. This impressive 250-foot vessel boasts a remarkable 25,000-ton capacity and features the latest in maritime technology. The state-of-the-art loading equipment and advanced propulsion systems ensure efficient operations, while the premium crew accommodations provide comfort during extended voyages. Every aspect of this ship is designed for optimal performance and reliability.',
        specs: {
          length: '250 feet (76.2 meters)',
          beam: '40 feet (12.2 meters)',
          draft: '14 feet (4.27 meters)',
          yearBuilt: '2020',
          maxSpeed: '22 knots',
          cruisingSpeed: '18 knots',
          cargoCapacity: '25,000 tons'
        },
        features: [
          'High-capacity cargo holds with climate control',
          'Advanced loading equipment with automated systems',
          'Comfortable crew quarters with modern amenities',
          'Fuel-efficient propulsion with dynamic positioning',
          'Modern navigation systems with integrated bridge',
          'Enhanced safety features with 24/7 monitoring'
        ],
        image: '../Asset/Fleet Picture/Cargo - Global Carrier.jpg'
      },
      'atlantic-voyager': {
        name: 'Atlantic Voyager',
        price: '$22,300,000',
        type: 'Cargo Ship',
        description: 'The Atlantic Voyager stands as a testament to modern maritime engineering. This massive 300-foot cargo vessel combines an impressive 35,000-ton capacity with the latest in maritime technology and safety systems. The advanced cargo handling equipment and state-of-the-art navigation systems ensure efficient and safe operations, while the premium crew facilities provide comfort during long-distance voyages. Environmental protection systems make this vessel a leader in sustainable shipping.',
        specs: {
          length: '300 feet (91.4 meters)',
          beam: '45 feet (13.7 meters)',
          draft: '16 feet (4.88 meters)',
          yearBuilt: '2024',
          maxSpeed: '24 knots',
          cruisingSpeed: '20 knots',
          cargoCapacity: '35,000 tons'
        },
        features: [
          'Massive cargo capacity with multi-level storage',
          'Latest maritime technology with smart systems',
          'Advanced safety systems with redundant backup',
          'Efficient cargo handling with automated controls',
          'Premium crew facilities with recreation areas',
          'Environmental protection systems with waste management'
        ],
        image: '../Asset/Fleet Picture/Cargo - Atlantic Voyager.jpg'
      },
      'crystal-paradise': {
        name: 'Crystal Paradise',
        price: '$75,000,000',
        type: 'Luxury Liner',
        description: 'Welcome aboard the Crystal Paradise, where luxury meets the horizon. This magnificent 500-foot liner accommodates 800 passengers in unparalleled comfort and style. Multiple fine dining restaurants offer world-class cuisine, while the luxury swimming pools and entertainment venues ensure endless possibilities for relaxation and enjoyment. The spa and fitness center provide wellness options, while the premium passenger suites offer breathtaking ocean views.',
        specs: {
          length: '500 feet (152.4 meters)',
          beam: '65 feet (19.8 meters)',
          draft: '20 feet (6.1 meters)',
          maxSpeed: '25 knots',
          yearBuilt: '2017',
          cruisingSpeed: '20 knots',
          passengerCapacity: '800'
        },
        features: [
          'Multiple fine dining restaurants with international cuisine',
          'Luxury swimming pools with private cabanas',
          'Entertainment venues with live performances',
          'Full-service spa and fitness center',
          'Premium passenger suites with ocean views',
          'Panoramic observation decks with lounging areas'
        ],
        image: '../Asset/Fleet Picture/Liner - Crystal Paradise.jpg'
      },
      'oceanic-majesty': {
        name: 'Oceanic Majesty',
        price: '$92,500,000',
        type: 'Luxury Liner',
        description: 'The Oceanic Majesty redefines luxury cruising with its opulent 600-foot design. Accommodating 1,200 passengers, this vessel offers a perfect blend of grandeur and comfort. The world-class amenities include a magnificent theater, exciting casino, and premium spa facilities. Multiple restaurants and bars cater to diverse tastes, while the shopping arcade provides a luxury retail experience. Every detail is crafted to ensure an unforgettable journey.',
        specs: {
          length: '600 feet (182.9 meters)',
          beam: '75 feet (22.9 meters)',
          draft: '22 feet (6.7 meters)',
          yearBuilt: '2021',
          maxSpeed: '26 knots',
          cruisingSpeed: '22 knots',
          passengerCapacity: '1,200',
        },
        features: [
          'Grand theater with Broadway-style shows',
          'Casino and gaming facilities with VIP rooms',
          'Luxury spa center with treatment suites',
          'Multiple restaurants and themed bars',
          'Premium shopping arcade with luxury brands',
          'State-of-the-art fitness center with classes'
        ],
        image: '../Asset/Fleet Picture/Liner - Oceanic Majesty.jpg'
      },
      'royal-odyssey': {
        name: 'Royal Odyssey',
        price: '$120,000,000',
        type: 'Luxury Liner',
        description: 'The Royal Odyssey stands as the crown jewel of our luxury liner fleet. This magnificent 700-foot vessel offers an unparalleled cruising experience for 1,500 passengers. From its multiple luxury restaurants and grand ballroom to the theater complex and premium shopping district, every space is designed to amaze. The extensive spa facilities and multiple swimming pools ensure relaxation, while the recreation areas provide endless entertainment options.',
        specs: {
          length: '700 feet (213.4 meters)',
          beam: '85 feet (25.9 meters)',
          draft: '25 feet (7.6 meters)',
          yearBuilt: '2023',
          maxSpeed: '28 knots',
          cruisingSpeed: '24 knots',
          passengerCapacity: '1,500',
        },
        features: [
          'Multiple luxury restaurants with celebrity chefs',
          'Grand ballroom with crystal chandeliers',
          'Theater and entertainment complex',
          'Premium shopping district with boutiques',
          'Extensive spa facilities with hydrotherapy',
          'Multiple swimming pools and recreation areas'
        ],
        image: '../Asset/Fleet Picture/Liner - Royal Odyssey.jpg'
      }
    };

    // Update the page content if ship data exists
    if (shipData[shipId]) {
      const ship = shipData[shipId];
      
      // Update ship name with animation
      const shipName = document.querySelector('.ship-name');
      shipName.style.opacity = '0';
      shipName.textContent = ship.name;
      setTimeout(() => {
        shipName.style.transition = 'opacity 0.5s ease-in-out';
        shipName.style.opacity = '1';
      }, 100);
      
      // Update price with animation
      const shipPrice = document.querySelector('.ship-price');
      shipPrice.style.opacity = '0';
      shipPrice.textContent = ship.price;
      setTimeout(() => {
        shipPrice.style.transition = 'opacity 0.5s ease-in-out, transform 0.5s ease-in-out';
        shipPrice.style.opacity = '1';
        shipPrice.style.transform = 'translateY(0)';
      }, 200);
      
      // Update type with fade-in animation
      const shipType = document.querySelector('.ship-type p');
      shipType.style.opacity = '0';
      shipType.textContent = ship.type;
      setTimeout(() => {
        shipType.style.transition = 'opacity 0.5s ease-in-out';
        shipType.style.opacity = '1';
      }, 300);
      
      // Update built year with fade-in animation
      const builtYear = document.querySelector('.ship-built-year p');
      builtYear.style.opacity = '0';
      builtYear.textContent = ship.specs.yearBuilt;
      setTimeout(() => {
        builtYear.style.transition = 'opacity 0.5s ease-in-out';
        builtYear.style.opacity = '1';
      }, 400);
      
      // Update description with fade-in animation
      const shipDesc = document.querySelector('.ship-description p');
      shipDesc.style.opacity = '0';
      shipDesc.textContent = ship.description;
      setTimeout(() => {
        shipDesc.style.transition = 'opacity 0.5s ease-in-out';
        shipDesc.style.opacity = '1';
      }, 500);
      
      // Update specifications with staggered animation
      const specItems = document.querySelectorAll('.spec-item');
      let i = 0;
      
      // Create a mapping of which specs to show
      const specsToShow = ['length', 'beam', 'draft', 'maxSpeed', 'cruisingSpeed'];
      
      // Add the appropriate capacity field based on ship type
      if (ship.type === 'Cargo Ship') {
        specsToShow.push('cargoCapacity');
      } else {
        specsToShow.push('passengerCapacity');
      }
      
      // Update each specification item
      specItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        const specKey = specsToShow[index];
        if (specKey) {
          // Handle capacity labels and values
          if (specKey === 'cargoCapacity') {
            item.querySelector('h3').textContent = 'Cargo Capacity';
            item.querySelector('p').textContent = `${ship.specs[specKey]}`;
          } else if (specKey === 'passengerCapacity') {
            item.querySelector('h3').textContent = 'Passenger Capacity';
            item.querySelector('p').textContent = `${ship.specs[specKey]} passengers`;
          } else {
            item.querySelector('p').textContent = ship.specs[specKey];
          }
          
          setTimeout(() => {
            item.style.transition = 'opacity 0.5s ease-in-out, transform 0.5s ease-in-out';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 600 + (index * 100));
        }
      });
      
      // Update features with staggered animation
      const featuresList = document.querySelector('.ship-features ul');
      featuresList.innerHTML = ship.features.map((feature, index) => `
        <li style="opacity: 0; transform: translateX(-20px); transition: opacity 0.5s ease-in-out, transform 0.5s ease-in-out; transition-delay: ${700 + (index * 100)}ms;">
          ${feature}
        </li>
      `).join('');
      
      // Trigger features animation
      setTimeout(() => {
        const featureItems = featuresList.querySelectorAll('li');
        featureItems.forEach(item => {
          item.style.opacity = '1';
          item.style.transform = 'translateX(0)';
        });
      }, 100);
      
      // Update main image with fade-in animation
      const mainImage = document.getElementById('mainShipImage');
      mainImage.style.opacity = '0';
      mainImage.style.transform = 'scale(0.95)';
      mainImage.src = ship.image;
      mainImage.onload = () => {
        mainImage.style.transition = 'opacity 0.8s ease-in-out, transform 0.8s ease-in-out';
        mainImage.style.opacity = '1';
        mainImage.style.transform = 'scale(1)';
      };
      
      // Remove thumbnail section since we only want one image
      const thumbnailsSection = document.querySelector('.thumbnail-images');
      if (thumbnailsSection) {
        thumbnailsSection.remove();
      }
    }
  }
});