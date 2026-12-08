

(async () => {
    const h2 = document.querySelector('h2');
    const table = document.createElement('table');
    
    const response = await fetch('/api/v1/menu');
    const menuItems = await response.json();

    menuItems.forEach((item) => {
        const tr = document.createElement('tr');
        const td1 = document.createElement('td');
        const td2 = document.createElement('td');
        const td3 = document.createElement('td');

        td1.textContent = item.name;
        td2.textContent = item.description;
        td3.textContent = `$${item.price.toFixed(2)}`;

        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        table.appendChild(tr);
    });

})();

console.log('home laoded meow')
