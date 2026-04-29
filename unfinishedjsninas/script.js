alldishess = [];
let section = document.querySelector(`section`);
let vegetarian = false;
let nuts = false;
let vegcheck = document.getElementById(`vegcheck`);
let nutscheck = document.getElementById(`nutcheck`);

vegcheck.addEventListener(`click`, function(){
    vegetarian = !vegetarian;
    foodfiltri();
})

nutscheck.addEventListener(`click`, function(){
    nuts = !nuts;
    foodfiltri();
})
async function alldishes(){
    try{
        let response1 = await fetch(`https://restaurant.stepprojects.ge/api/Products/GetAll`);
        let response2 = await fetch(`https://restaurant.stepprojects.ge/api/Products/GetFiltered`);
        let monacemi = await response1.json();
        let monacemi1 = await response2.json();

        let all = monacemi.concat(monacemi1);
        // let sxvadishes = {};

        for(let i = 0; i < all.length; i++){
            alldishess.push(all[i])
        }

        
        foodfiltri();
    }catch(error){
        console.log(error);
        
    }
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


            baratebi.push(`
            <div class="card">
            <img src="${dish.image}">
            <h3>${dish.name}</h3>
            <p>ფასი: ${dish.price}</p>
            <p>${dish.vegeterian ? `ვეგეტარიანული` : `ხორციანი`}</p>
            <p>${dish.nuts ? `თხილით` : ``}</p>
            <p>სიცხარე: ${dish.spiciness}</p>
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

