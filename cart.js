let basketData = [];
let cartcountEl = document.getElementById(`cartcount`);
let cartcontent = document.getElementById(`cartcont`);

async function basketlod(){
    try{
        let res = await fetch(`https://restaurant.stepprojects.ge/api/Baskets/GetAll`);
        basketData = await res.json();
        console.log(basketData);
        let total = 0;
        for(let i = 0; i < basketData.length; i++){
            total += basketData[i].quantity;
        }
        cartcountEl.textContent = total;
        
        updatecart();
    }catch(err){
        console.log(err);
        
    }
}
function updatecart(){
    if(basketData.length === 0){
        cartcontent.innerHTML =  `
        <div class='cart-empty'>
        <div class= 'cartcempty'>0</div>
        <p>კალათა ცარიელია</p>
        <a href='index.html' class='menubtn'>მენიუს გვერდზე დაბრუნება</a>
        </div>
        `;
        return;
    }

    let alltotal = 0;
    for(let i = 0; i < basketData.length; i++){
        alltotal += basketData[i].product.price * basketData[i].quantity;
    }


    let eachr = [];
    for(let i = 0; i < basketData.length; i++){
        let eachit = basketData[i];
        let totall = eachit.product.price * eachit.quantity;

        eachr.push(`
            <div class='cartitem' id='cartitemm-${eachit.id}'>
            <img src='${eachit.product.image}' alt='${eachit.name}'>
            <div class='cartinf'>
            <h4>${eachit.product.name}</h4>
            <p>${eachit.product.price} ₾ </p>
            </div>
            <div class='cartitemcntr'>
            <span class='itemprice'>${totall.toFixed(2)} ₾ </span>
            <div class='crtcntr'>
            <button class='crtbtn' onclick='changecntr(${eachit.product.id}, ${eachit.quantity}, -1)'>-</button>
            <span class='cntrnumb' id='cntr-${eachit.id}'>${eachit.quantity}</span>
            <button class='crtbtn'onclick='changecntr(${eachit.product.id}, ${eachit.quantity}, 1)'>+</button>
            </div>
            <button class='removebtn' onclick='removeItem(${eachit.product.id})'>წაშლა</button>
            </div>
            </div>
            `);
    };

    cartcontent.innerHTML = `<div class='cartitems'>${eachr.join('')}</div>`;

    cartcontent.innerHTML += `
    <div class ='cartsum'>
    <div class='cartcumr'>
    <span>სულ</span>
    <span>${alltotal.toFixed(2)} ₾</span>
    </div>
    <button class='checkoutbtn' onclick='checkout()'>შეკვეთა</button>
    </div>
    `
}

async function changecntr(basketId, change){
    let currentit;
    for(let i = 0; i < basketData.length; i++){
        if(basketData[i].product.id === basketId){
            currentit = basketData[i];
        }
    }

    let nq = currentit.quantity + change;

    if(nq <= 0){
        removeItem(basketId);
        return;
    }

    try{
        await fetch(`https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket`, {
            method: 'PUT',
            headers:{
                'Content-Type':'Application/json'
            },
            body: JSON.stringify({
                productId: basketId,
                quantity: nq,
                price: 0
            })
        });
        basketlod();
    }catch(err){
        console.log(err);
        
    }
}
async function removeItem(basketId){
    try{
        await fetch(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${basketId}`, {
            method: `DELETE`
        });
        basketlod();
    }catch(err){
        console.log(err);
    }
}
function checkout(){
    alert(`შეკვეთა გაფორმებულია`);
}
basketlod();

