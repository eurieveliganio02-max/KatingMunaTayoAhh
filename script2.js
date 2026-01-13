function searchItem() {
    let input = document.getElementById("searchInput").value.toLowerCase();

    let mb101 = document.getElementById("mb101");
    let mb102 = document.getElementById("mb102");
    let mb301 = document.getElementById("mb301");
    let mb302 = document.getElementById("mb302");
    let mb303 = document.getElementById("mb303");
    let sto = document.getElementById("sto");
    let nf108_biology = document.getElementById("nf108_biology");
    let ba101_midwifery = document.getElementById("ba101_midwifery");
    let guest_room = document.getElementById("guest_room");
    let hot_kitchen = document.getElementById("hot_kitchen");
    
    

    if (mb101.textContent.toLowerCase().includes(input)) {
        mb101.style.display = "";
    } else {
        mb101.style.display = "none";
    }

    if (mb102.textContent.toLowerCase().includes(input)) {
        mb102.style.display = "";
    } else {
        mb102.style.display = "none";
    }

    if (mb301.textContent.toLowerCase().includes(input)) {
        mb301.style.display = "";
    } else {
        mb301.style.display = "none";
    }

    if (mb302.textContent.toLowerCase().includes(input)) {
        mb302.style.display = "";
    } else {
        mb302.style.display = "none";
    }

    if (mb303.textContent.toLowerCase().includes(input)) {
        mb303.style.display = "";
    } else {
        mb303.style.display = "none";
    }

    if (sto.textContent.toLowerCase().includes(input)) {
         sto.style.display = "";
    } else {
         sto.style.display = "none";
    }

    if (nf108_biology.textContent.toLowerCase().includes(input)) {
         nf108_biology.style.display = "";
    } else {
         nf108_biology.style.display = "none";
    }

    if (ba101_midwifery.textContent.toLowerCase().includes(input)) {
         ba101_midwifery.style.display = "";
    } else {
         ba101_midwifery.style.display = "none";
    }

    if (guest_room.textContent.toLowerCase().includes(input)) {
         guest_room.style.display = "";
    } else {
         guest_room.style.display = "none";
    }

    if (hot_kitchen.textContent.toLowerCase().includes(input)) {
         hot_kitchen.style.display = "";
    } else {
         hot_kitchen.style.display = "none";
    }

    



}