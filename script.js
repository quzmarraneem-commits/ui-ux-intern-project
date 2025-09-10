const about = document.getElementById("about-us");
const services = document.getElementById("services");
const contactUs = document.getElementById("contact-us");
const aboutUsSection = document.querySelector(".About-us");
const serviceSection = document.querySelector(".services");
const footer = document.querySelector(".footer");
const btn = document.querySelector(".btn");

btn.addEventListener("click", ()=>{
    aboutUsSection.scrollIntoView({
        behavior:"smooth"
    })
})

about.addEventListener("click", (e) =>{
    e.preventDefault()
    aboutUsSection.scrollIntoView({
        behavior:"smooth"
    })
})

services.addEventListener("click", (e) =>{
    e.preventDefault()
    serviceSection.scrollIntoView({
        behavior:"smooth"
    })
})

contactUs.addEventListener("click", (e) =>{
    e.preventDefault()
    footer.scrollIntoView({
        behavior:"smooth"
    })
})