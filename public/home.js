(async () => {
    try {
        const tbody = document.getElementById('menu-items');
        
        const response = await fetch(`/api/v1/menu`);
        const menuItems = await response.json();

        menuItems.forEach((item) => {
        const tr = document.createElement('tr');
        // tr.id = item._id;
        // tr.addEventListener('click', () => {
        //     getMenuItems(item._id);
        // });

        const td1 = document.createElement('td');
        const td2 = document.createElement('td');
        const td3 = document.createElement('td');
        const td4 = document.createElement('td');


        td1.textContent = item.name;
        td2.innerHTML = `<img src="${item.image}" alt="${item.name}" style="width: 100px; height: auto;">`;
        td3.textContent = item.description;
        td4.textContent = `$${item.price.toFixed(2)}`;



        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        tr.appendChild(td4);
        tbody.appendChild(tr);
        
    });
}
catch (error) {
    console.error('Error fetching menu items:', error);
    h2.textContent = 'Failed to load menu items.'; }


})();



// async function getMenuItems(id) {
//     try {
//         const tbody = document.getElementById('menu-items');
//         const response = await fetch(`/api/v1/menu/${id}`);
//         const menuItem = await response.json();

        
        
//     } catch (error) {
//         console.error('Error fetching menu items:', error);
//         h2.textContent = 'Failed to load menu items.';
//     }
// }

