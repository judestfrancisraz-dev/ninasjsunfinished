let alldishess = [];
let section = document.querySelector(`section`);
let vegetarian = false;
let nuts = false;
let vegcheck = document.getElementById(`vegcheck`);
let nutscheck = document.getElementById(`nutcheck`);
vegcheck.checked = false;
nutscheck.checked = false;
let spicerange = document.getElementById(`spiceRange`);
let spicevalue = document.getElementById(`spiceValue`);


vegcheck.addEventListener(`click`, function(){
    vegetarian = !vegetarian;
    foodfiltri();
})

nutscheck.addEventListener(`click`, function(){
    nuts = !nuts;
    foodfiltri();
})

spicerange.addEventListener(`input`, function(){
    if(spicerange.value == -1){
        spicevalue.textContent = `ნებისმიერი`
    }else{
        spicevalue.textContent = spicerange.value;
    }
    foodfiltri();

})

async function alldishes(){
    try{
        alldishess = [];

        vegcheck.checked = false;
        nutscheck.checked = false;

        vegetarian = false;
        nuts = false;
        spicerange.value = -1;
        spicevalue.textContent = `ნებისმიერი`;
        let response1 = await fetch(`https://restaurant.stepprojects.ge/api/Products/GetAll`);
        let response2 = await fetch(`https://restaurant.stepprojects.ge/api/Products/GetFiltered`);
        let monacemi = await response1.json();
        let monacemi1 = await response2.json();

        let all = monacemi.concat(monacemi1);
        // let sxvadishes = {};
        let ertdish = {};
        for(let i = 0; i < all.length; i++){
            let dish = all[i];
            if(!ertdish[dish.id]){
                ertdish[dish.id] = true;
                alldishess.push(dish)
            }
        }
        // for(let i = 0; i < all.length; i++){
        //     alldishess.push(all[i])
        // }

        
        foodfiltri();
    }catch(error){
        console.log(error);
        
    }
    updatecart()
}

function foodfiltri(){
    let filterdishes = [];

    for(let i = 0; i < alldishess.length; i++){
        let  dish = alldishess[i];
        let dat = true;

        if(vegetarian && !dish.vegeterian){
            dat = false;
        }
        if(nuts && !dish.nuts){
            dat = false;
        }
        if(spicerange.value != -1 && dish.spiciness != spicerange.value){
            dat = false;
        }
        if(dat){
            filterdishes.push(dish);
        }
        
    }

    showdishes(filterdishes);


}


    function showdishes(food){
        section.innerHTML = ``;
        let baratebi = [];
        for(let i = 0; i < food.length; i++){
        let dish = food[i];
        console.log(dish.name, dish.spiciness);
        }
        for(let i = 0; i < food.length; i++){
            let dish = food[i];


            baratebi.push(`
            <div class="card">
            <img src="${dish.image}">
            <h3>${dish.name}</h3>
            <p>ფასი: ${dish.price}</p>
            <p>${dish.vegeterian ? `ვეგეტარიანული` : `ხორციანი`}</p>
            <p>${dish.nuts ? `თხილით` : ``}</p>
            <p>სიცხარე: ${dish.spiciness}</p>
            <button class="add-btn" onclick="addtocart(${dish.id})">კალათაში დამატება</button>
            </div>
            `)

        }

        section.innerHTML = baratebi.join(``)
    }
alldishes()



let salads = document.getElementById(`salads`);
let soups = document.getElementById(`soups`);

salads.addEventListener(`click`, function(){
    let gafiltrulisalads = [];
    for(let i = 0; i < alldishess.length; i++){
        let dish = alldishess[i];

        if(dish.categoryId === 1){
            gafiltrulisalads.push(`
                <div class="card">
            <img src="${dish.image}">
            <h3>${dish.name}</h3>
            <p>ფასი: ${dish.price}</p>
            <p>${dish.vegeterian ? `ვეგეტარიანული` : `ხორციანი`}</p>
            <p>${dish.nuts ? `თხილით` : ``}</p>
            <p>${dish.spiciness}</p>
            </div>
            `)
        }
    }

    section.innerHTML = gafiltrulisalads.join(``);
})


soups.addEventListener(`click`, function(){
    let gafiltrulisalads = [];
    for(let i = 0; i < alldishess.length; i++){
        let dish = alldishess[i];

        if(dish.categoryId === 2){
            gafiltrulisalads.push(`
                <div class="card">
            <img src="${dish.image}">
            <h3>${dish.name}</h3>
            <p>ფასი: ${dish.price}</p>
            <p>${dish.vegeterian ? `ვეგეტარიანული` : `ხორციანი`}</p>
            <p>${dish.nuts ? `თხილით` : ``}</p>
            <p>${dish.spiciness}</p>
            </div>
            `)
        }
    }

    section.innerHTML = gafiltrulisalads.join(``);
})


let chicken = document.getElementById(`chicken`);
chicken.addEventListener(`click`, function(){
    let gafiltrulisalads = [];
    for(let i = 0; i < alldishess.length; i++){
        let dish = alldishess[i];

        if(dish.categoryId === 3){
            gafiltrulisalads.push(`
                <div class="card">
            <img src="${dish.image}">
            <h3>${dish.name}</h3>
            <p>ფასი: ${dish.price}</p>
            <p>${dish.vegeterian ? `ვეგეტარიანული` : `ხორციანი`}</p>
            <p>${dish.nuts ? `თხილით` : ``}</p>
            <p>${dish.spiciness}</p>
            </div>
            `)
        }
    }

    section.innerHTML = gafiltrulisalads.join(``);
})


let beef = document.getElementById(`beef`);

beef.addEventListener(`click`, function(){
    let gafiltrulisalads = [];
    for(let i = 0; i < alldishess.length; i++){
        let dish = alldishess[i];

        if(dish.categoryId === 4){
            gafiltrulisalads.push(`
                <div class="card">
            <img src="${dish.image}">
            <h3>${dish.name}</h3>
            <p>ფასი: ${dish.price}</p>
            <p>${dish.vegeterian ? `ვეგეტარიანული` : `ხორციანი`}</p>
            <p>${dish.nuts ? `თხილით` : ``}</p>
            <p>${dish.spiciness}</p>
            </div>
            `)
        }
    }

    section.innerHTML = gafiltrulisalads.join(``);
})


let seafood = document.getElementById(`seafood`);

seafood.addEventListener(`click`, function(){
    let gafiltrulisalads = [];
    for(let i = 0; i < alldishess.length; i++){
        let dish = alldishess[i];

        if(dish.categoryId === 5){
            gafiltrulisalads.push(`
                <div class="card">
            <img src="${dish.image}">
            <h3>${dish.name}</h3>
            <p>ფასი: ${dish.price}</p>
            <p>${dish.vegeterian ? `ვეგეტარიანული` : `ხორციანი`}</p>
            <p>${dish.nuts ? `თხილით` : ``}</p>
            <p>${dish.spiciness}</p>
            </div>
            `)
        }
    }

    section.innerHTML = gafiltrulisalads.join(``);
})

let vegetable = document.getElementById(`vegetable`);
vegetable.addEventListener(`click`, function(){
    let gafiltrulisalads = [];
    for(let i = 0; i < alldishess.length; i++){
        let dish = alldishess[i];

        if(dish.categoryId === 6){
            gafiltrulisalads.push(`
                <div class="card">
            <img src="${dish.image}">
            <h3>${dish.name}</h3>
            <p>ფასი: ${dish.price}</p>
            <p>${dish.vegeterian ? `ვეგეტარიანული` : `ხორციანი`}</p>
            <p>${dish.nuts ? `თხილით` : ``}</p>
            <p>${dish.spiciness}</p>
            </div>
            `)
        }
    }

    section.innerHTML = gafiltrulisalads.join(``);
})

let bits = document.getElementById(`bits`);

bits.addEventListener(`click`, function(){
    let gafiltrulisalads = [];
    for(let i = 0; i < alldishess.length; i++){
        let dish = alldishess[i];

        if(dish.categoryId === 7){
            gafiltrulisalads.push(`
                <div class="card">
            <img src="${dish.image}">
            <h3>${dish.name}</h3>
            <p>ფასი: ${dish.price}</p>
            <p>${dish.vegeterian ? `ვეგეტარიანული` : `ხორციანი`}</p>
            <p>${dish.nuts ? `თხილით` : ``}</p>
            <p>${dish.spiciness}</p>
            </div>
            `)
        }
    }

    section.innerHTML = gafiltrulisalads.join(``);
})

let ontheside = document.getElementById(`ontheside`);
ontheside.addEventListener(`click`, function(){
    let gafiltrulisalads = [];
    for(let i = 0; i < alldishess.length; i++){
        let dish = alldishess[i];

        if(dish.categoryId === 8){
            gafiltrulisalads.push(`
                <div class="card">
            <img src="${dish.image}">
            <h3>${dish.name}</h3>
            <p>ფასი: ${dish.price}</p>
            <p>${dish.vegeterian ? `ვეგეტარიანული` : `ხორციანი`}</p>
            <p>${dish.nuts ? `თხილით` : ``}</p>
            <p>${dish.spiciness}</p>
            </div>
            `)
        }
    }

    section.innerHTML = gafiltrulisalads.join(``);
})


let resetBTN = document.getElementById(`reset`);

resetBTN.addEventListener(`click`, alldishes);




async function updatecart(){
    try{
        let resp = await fetch(`https://restaurant.stepprojects.ge/api/Baskets/GetAll`)
        let kalata = await resp.json();
        let total = 0;
        for(let i = 0; i < kalata.length; i++){
            total += kalata[i].quantity;
        }

        document.getElementById(`cartcount`).textContent = total;
    }catch(err){
        console.log(err);
        
    }
}

async function addtocart(productId){
    try{
        await fetch(`https://restaurant.stepprojects.ge/api/Baskets/AddToBasket`, {
            method: 'POST',
            headers:{
                'Content-Type':'Application/json'
            },
            body: JSON.stringify({
                productId: productId,
                quantity: 1
            })
        })
        updatecart();
    }catch(err){
        console.log(err);
    }
}