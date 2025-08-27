let api = "https://randomuser.me/api/";
let btn = document.querySelector('#btn');
let row = document.querySelector('#row');

async function getData() {
    const response = await fetch(api);
    const data = await response.json();
    let item = data.results[0];

    row.innerHTML = ''; // Eski kartani tozalash

    let card = document.createElement('div');
    card.className = 'bg-white w-[480px] h-auto mt-10 rounded-2xl p-6 shadow-xl';

    card.innerHTML = `
        <div class="flex justify-center">
            <img class="w-32 h-32 rounded-full" src="${item.picture.large}" alt="Profile">
        </div>
        <h1 class="text-4xl text-[#16A784] text-center mt-4">${item.name.first} ${item.name.last}</h1>
        <p class="text-2xl text-center text-black">Frontend Developer</p>
        <div class="flex justify-center items-center gap-4 mt-4">
            <div class="bg-[#16A784B2] w-20 h-1"></div>
            <div class="bg-[#16A784B2] w-20 h-1"></div>
        </div>
        <p class="text-xl text-black mt-4"> Phone: ${item.phone}</p>
        <p class="text-xl text-black mt-2"> Manzil: ${item.location.city}, ${item.location.country}</p>
        <p class="text-xl text-black mt-2"> Yosh: ${item.dob.age}</p>
        <p class="text-xl text-black mt-2"> Email: ${item.email}</p>
    `;

    row.appendChild(card);
}

btn.addEventListener('click', getData);
