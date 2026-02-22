async function getData() {
    let API = "https://fakestoreapi.com/products";
    let res = await fetch(API);
    let arr = await res.json();

    let trs = "";

    for (let ind in arr) {
        trs += `
        <tr>
            <td>${arr[ind].id}</td>
            <td>${arr[ind].title}</td>
            <td>${arr[ind].price}</td>
            <td><img src="${arr[ind].image}" width="50"></td>
        </tr>
        `;
    }

    let table = `
        <table border="1">
            <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Price</th>
                <th>Image</th>
            </tr>
            ${trs}
        </table>
    `;

    
    document.body.innerHTML += table;
}