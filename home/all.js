// Add an event listener to the window object for the 'scroll' event
window.addEventListener('scroll', () => {
    // Select the first element in the document with the class 'product-categories'
    const categories = document.querySelector('.product-categories');
  
    // Check if the page has been scrolled vertically (scrollY is greater than 0)
    if (window.scrollY > 0) {
      // If the page has been scrolled, add the 'scrolled' class to the 'product-categories' element
      categories.classList.add('scrolled');
    } else {
      // If the page is at the top (not scrolled), remove the 'scrolled' class from the 'product-categories' element
      categories.classList.remove('scrolled');
    }
  });
  