const container = document.getElementById('container');

container.addEventListener('pointerdown', function(event) {
    // 1. Create the element
    const dot = document.createElement('div');
    
    function randomRGB(){
        const r = Math.floor(Math.random()*256);
        const g = Math.floor(Math.random()*256);
        const b = Math.floor(Math.random()*256);
        return `rgb(${r}, ${g}, ${b})`;
    }
    
    const fillColor = randomRGB();
    const l = 1;
    console.log(fillColor)

    // 2. Define the size
    const size = window.innerWidth*0.4; 
    
    // 3. Apply styles
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.backgroundColor = fillColor; // You can use your color object here
    dot.style.position = 'absolute';
    // dot.style.z-index = l + 1;
    
    // 4. Position it (adjusting by half size so the mouse is in the center)
    dot.style.left = (event.clientX - size / 2) + 'px';
    dot.style.top = (event.clientY - size / 2) + 'px';
    
    // 5. Make it a circle (optional)
    dot.style.borderRadius = '50%';
    
    // 6. Add it to the page
    container.appendChild(dot);
});