let memories = [
    { img: "images/pic1.jpeg", title: "To my alzhagii 💖", text: "Let's start with my fav pic.. ❤️" },
    { img: "images/pic2.jpeg", title: "First Day ", text: "namma frst frst senthu oru pic eduthu post pothu namma journey ya start panna dayyy..." },
    { img: "images/pic3.jpeg", title: "Mall day", text: "frst outing with you..naan nalla enjoy pannunen unga kuda close aaga start pannunen nu feel aana dayy..." },
    { img: "images/pic4.jpeg", title: "en bday dress vantha day ig APRIL 2 or 3", text: "antha day namma chinna pilla mathiri apadi thoongunum..room 222 in oprah antha day romba special full day unga kuda thaan irunthean.." },
    { img: "images/pic5.jpeg", title: "Mk'25", text: "oru day full la nalla sapthu pesi konjam richie kuda sanda konjam konjal..i won't forget this dayyy..." },
    { img: "images/pic6.jpeg", title: "BDAY  💕", text: "Entha pic pathaley enaku simon anna thaan nyabagam varuvanga.lol..antha anna va crop panni fam pic eduthom " },
    { img: "images/pic7.jpeg", title: "BDAY🌼", text: "ayyo..pavam antha anna va sethukalamm.." },
    { img: "images/pic8.jpeg", title: "NRI MESS 😂", text: "namma onna oru half sem fulla sapthom..afternnon sapthutu apram evening thaan room povum..namma pesatha story kadaiyathu visayam kadaiyathu..jollly pannama iruntha dayy kadaiyavey kadaithuu... " },
    { img: "images/pic9.jpeg", title: "SUN KISSED ❤️", text: "namma related story pothom..unexpected pic ka kadachuthu.." },
    { img: "images/pic10.jpeg", title: "BDAY 21 💫", text: "Abi akka nalla plan panni..serapaga panna dayy...dance panni sirichu vaiyura valicha dayy.." },

    { img: "images/pic11.jpeg", title: " BDAY 21", text: "Other pic of your bday where we all celebrated together " },
    { img: "images/pic12.jpeg", title: "Fun Times 😂", text: "unga mrg ku etha banner rahh vaika naan decide panna day..lol and i enjoyed that so much with yuhh!!" },
    { img: "images/pic13.jpeg", title: "Memories 📸", text: "Captured moments, endless emotions" },
    { img: "images/pic14.jpeg", title: "FUNNY GURLL", text: "LOOSU PONNU PAHH!!" },
    { img: "images/pic15.jpeg", title: "ONAM 🌸", text: "Onna saree kathi padatha padu pathumm..rich ungala romba rasichii sight adichithu irunthaann..." },

    { img: "images/pic16.jpeg", title: "Food fest", text: "the day we eat food cheaplyy..but we enjoy it ig" },
    { img: "images/pic18.jpeg", title: "hostel program😊", text: "You gave me so many reasons to smile" },
    { img: "images/pic19.jpeg", title: "Megaplay 25💫", text: "the day we spend our last megaplayy.." },
    { img: "images/pic20.jpeg", title: "Megaplay 25💫", text: "Making the most of every moment now" },

    { img: "images/pic21.jpeg", title: "Megaplay 25💫", text: "Didn’t think this day would come so soon that this our last megaplayy" },
    { img: "images/pic22.jpeg", title: "Megaplay 25💫", text: "It won’t be the same without you here i am gonna miss yuhh so muchhhh!!!" },
    { img: "images/pic23.jpeg", title: "Megaplay 25❤️", text: "My fav pic of us together.." },
    { img: "images/pic24.jpeg", title: "Final 💖", text: "Last hostel fuc..ana ennala thaan unga kuda olunga time spend panna mudiyala..manichikonga..enimel namma onna hostel la iruka mudiyathu so entha last moment pic vachi etha end pandren..LOVE YUHHH ANNII 💖" }
];

let index = 0;

function showMemory() {
    document.getElementById("image").src = memories[index].img;
    document.getElementById("title").innerText = memories[index].title;
    document.getElementById("text").innerText = memories[index].text;
}

function nextMemory() {
    index++;
    if (index < memories.length) {
        showMemory();
    } else {
        alert("I love you so much ❤️");
    }
}

// Load first memory
showMemory();