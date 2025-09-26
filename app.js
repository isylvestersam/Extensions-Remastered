const themeToggle = document.querySelector('.themeToggle');
const headerBar = document.querySelector('.headerBar');
const darkLogo = document.querySelector('.darkLogo');
const lightLogo = document.querySelector('.lightLogo');
const cards = document.querySelectorAll('.cards');
const texts = document.querySelectorAll('.texts');
const removeBtn = document.querySelectorAll('.removeBtn');
const toggleBg = document.querySelectorAll('.toggleBg');
const filterAll = document.querySelector('.filterAll');
const filterActive = document.querySelector('.filterActive');
const filterInactive = document.querySelector('.filterInactive');
const filterLabel = document.querySelectorAll('.filterLabel');
const Headtexts = document.querySelectorAll('.Headtexts');
const toggleCelestials = document.querySelectorAll('.toggleCelestials');
const activeToggle = document.querySelectorAll('.activeToggle');
const filter = document.querySelectorAll('.filter');
const celestialBg = document.querySelector('.celestialBg');

themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
        toggleCelestials[0].classList.add('hidden')
        toggleCelestials[1].classList.remove('hidden')
        celestialBg.classList.remove('bg-[#EEEEEE]')
        celestialBg.classList.add('bg-[#2F354C]')
        document.body.classList.remove('lightMode')
        document.body.classList.add('darkMode')
        headerBar.classList.remove('bg-[#FCFDFF]')
        headerBar.classList.add('bg-[#1F2535]')
        lightLogo.classList.remove('hidden')
        darkLogo.classList.add('hidden')
        
        cards.forEach(card => {
            card.classList.remove('bg-[#FCFDFF]', 'shadow-around')
            card.classList.add('bg-[#1F2535]', 'border', 'border-[#525868]')
            
        })
        texts.forEach(text => {
            text.classList.remove('text-[#0D1436]', 'text-[#4D5057]')
            text.classList.add('text-white')
        })
        Headtexts.forEach(Htext => {
            Htext.classList.remove('text-[#0F183F]')
            Htext.classList.add('text-white')
        })
        removeBtn.forEach(rBtn => {
            rBtn.classList.add('text-white', 'border-[#525868]')
            rBtn.classList.remove('text-black', 'bg-[#FCFDFF]')
        })
        toggleBg.forEach(tBg => {
            tBg.classList.remove('bg-gray-300')
            tBg.classList.add('bg-[#505666]')
        })
        // filter.forEach(f => {
        //     f.classList.remove('bg-[#FBFEFF]')
        //     f.classList.add('bg-[#2F354C]', 'text-[#F4F8F9]')
        // })
    }
    else {
        toggleCelestials[1].classList.add('hidden')
        toggleCelestials[0].classList.remove('hidden');
        celestialBg.classList.add('bg-[#EEEEEE]')
        celestialBg.classList.remove('bg-[#2F354C]')
        document.body.classList.add('lightMode')
        document.body.classList.remove('darkMode')
        headerBar.classList.add('bg-[#FCFDFF]')
        headerBar.classList.remove('bg-[#1F2535]')
        lightLogo.classList.add('hidden')
        darkLogo.classList.remove('hidden');
        cards.forEach(card => {
            card.classList.add('bg-[#FCFDFF]', 'shadow-around')
            card.classList.remove('bg-[#1F2535]', 'border', 'border-[#525868]')
            
        })
        texts.forEach(text => {
            text.classList.add('text-[#0D1436]', 'text-[#4D5057]')
            text.classList.remove('text-white')
        })
        // addBtn.forEach(rBtn => {
        //     rBtn.classList.remove('text-white', 'border-[#525868]')
        // })
        toggleBg.forEach(tBg => {
            tBg.classList.add('bg-gray-300')
            tBg.classList.remove('bg-[#505666]')
        })
        Headtexts.forEach(Htext => {
            Htext.classList.add('text-[#0F183F]')
            Htext.classList.remove('text-white')
        })
        // filter.forEach(f => {
        //     f.classList.add('bg-[#FBFEFF]')
        //     f.classList.remove('bg-[#2F354C]', 'text-[#F4F8F9]', 'bg-[#1F2535]')
        // })
        removeBtn.forEach(rBtn => {
            rBtn.classList.remove('text-white', 'border-[#525868]')
            rBtn.classList.add('text-black')
        })
    }
})

activeToggle.forEach((toggle, idx) => {
    toggle.addEventListener('click', () => {
        if (toggle.checked){
            cards[idx].classList.add('active')
            cards[idx].classList.remove('inactive')
            if (filterActive.checked || filterInactive.checked) {
                cards[idx].classList.remove('hidden')
                cards[idx].classList.add('flex')
            }
        }
        else {
            cards[idx].classList.remove('active')
            cards[idx].classList.add('inactive')
            if (filterActive.checked || filterInactive.checked) {
                cards[idx].classList.add('hidden')
                cards[idx].classList.remove('flex')
            }
            
        }
    })
})

filter.forEach((f) => {
    f.addEventListener('change', () => {
    if (filterAll.checked){
        cards.forEach((card) => {
            card.classList.remove('hidden')
            card.classList.add('flex')
        })
    }

    else if (filterActive.checked){
        cards.forEach((card) => {
            if (card.classList.contains('active')){
                card.classList.remove('hidden')
                card.classList.add('flex')
            }
            else {
                card.classList.remove('flex')
                card.classList.add('hidden')
            }
        })
    }


    else if (filterInactive.checked){
        cards.forEach((card) => {
            if (card.classList.contains('inactive')){
                card.classList.remove('hidden')
                card.classList.add('flex')
            }
            else {
                card.classList.remove('flex')
                card.classList.add('hidden')
            }
        })
    }
})
})

