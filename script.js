const modal = document.getElementById("mapModal")
const btn = document.getElementById("openMap")
const span = document.querySelector(".close-modal")
const menuToggle = document.getElementById("menuToggle")
const sideMenu = document.getElementById("sideMenu")

btn.onclick = function() {
    modal.style.display = "block"
}

span.onclick = function() {
    modal.style.display = "none"
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none"
    }
}

if (menuToggle) {
    menuToggle.onclick = function() {
        sideMenu.classList.toggle("hidden")
        if (sideMenu.classList.contains("hidden")) {
            menuToggle.innerHTML = "☰"
        } else {
            menuToggle.innerHTML = "✕"
        }
    }
}

function initGallery(container) {
    let currentIndex = 0
    const gallery = container.querySelector('.gallery')
    const items = container.querySelectorAll('.gallery_item')
    const totalItems = items.length
    const nextBtn = container.querySelector('.nextButton')
    const prevBtn = container.querySelector('.prevButton')

    function updateGallery() {
        const offset = -currentIndex * 100
        gallery.style.transform = `translateX(${offset}%)`
    }

    if (nextBtn) {
        nextBtn.onclick = function() {
            if (currentIndex < totalItems - 1) {
                currentIndex++
            } else {
                currentIndex = 0
            }
            updateGallery()
        }
    }

    if (prevBtn) {
        prevBtn.onclick = function() {
            if (currentIndex > 0) {
                currentIndex--
            } else {
                currentIndex = totalItems - 1
            }
            updateGallery()
        }
    }
}

document.querySelectorAll('.gallery_container').forEach(container => {
    initGallery(container)
})

emailjs.init("h27y5cg4yjsm-m_pn")

const contactForm = document.getElementById("contactForm")
const formStatus = document.getElementById("formStatus")

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault()

        const submitBtn = contactForm.querySelector('button[type="submit"]')
        const originalText = submitBtn.textContent
        submitBtn.textContent = "Отправка..."
        submitBtn.disabled = true

        const templateParams = {
            from_name: document.getElementById("userName").value,
            from_email: document.getElementById("userEmail").value,
            message: document.getElementById("userMessage").value,
            to_name: "FromSoftware Fan Site",
            reply_to: document.getElementById("userEmail").value
        }

        emailjs.send("service_9vk8wik", "template_vff3jyi", templateParams)
            .then(function(response) {
                formStatus.innerHTML = "Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время."
                formStatus.className = "form-status success"
                contactForm.reset()
                setTimeout(() => {
                    formStatus.innerHTML = ""
                    formStatus.className = "form-status"
                }, 5000)
            })
            .catch(function(error) {
                formStatus.innerHTML = "Ошибка отправки. Пожалуйста, попробуйте позже."
                formStatus.className = "form-status error"
                console.error("EmailJS Error:", error)
                setTimeout(() => {
                    formStatus.innerHTML = ""
                    formStatus.className = "form-status"
                }, 5000)
            })
            .finally(function() {
                submitBtn.textContent = originalText
                submitBtn.disabled = false
            })
    })
}

function showStatus(text, type) {
    const formStatus = document.getElementById("formStatus")
    formStatus.innerHTML = text
    formStatus.className = `form-status ${type}`
    
    setTimeout(() => {
        formStatus.innerHTML = ""
        formStatus.className = "form-status"
    }, 5000)
}

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault()
        const name = document.getElementById("userName").value.trim()
        const email = document.getElementById("userEmail").value.trim()
        const message = document.getElementById("userMessage").value.trim()
        const submitBtn = contactForm.querySelector('button[type="submit"]')
        if (name.length < 2) {
            showStatus("Name is too short", "error")
            return
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            showStatus("Please enter a valid email", "error")
            return
        }
        if (message.length < 10) {
            showStatus("Message must be at least 10 characters", "error")
            return
        }
        const originalText = submitBtn.textContent
        submitBtn.textContent = "Sending..."
        submitBtn.disabled = true
        const templateParams = {
            from_name: name,
            from_email: email,
            message: message,
            to_name: "FromSoftware Fan Site",
            reply_to: email
        }
        emailjs.send("service_9vk8wik", "template_vff3jyi", templateParams)
            .then(function() {
                showStatus("Message sent successfully!", "success")
                contactForm.reset()
            })
            .catch(function(error) {
                showStatus("Error sending message. Try again later.", "error")
                console.error("EmailJS Error:", error)
            })
            .finally(function() {
                submitBtn.textContent = originalText
                submitBtn.disabled = false
            })
    })
}

function showStatus(text, type) {
    const formStatus = document.getElementById("formStatus")
    formStatus.innerHTML = text
    formStatus.className = `form-status ${type}`
    
    setTimeout(() => {
        formStatus.innerHTML = ""
        formStatus.className = "form-status"
    }, 5000)
}

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active')
        }
    })
}, {
    threshold: 0.1
})
const blocksToAnimate = document.querySelectorAll('.history, .gen-dir, .komanda, .office, .razrabotka, .brend, .gallery_container, .feedback-form')
blocksToAnimate.forEach(block => {
    block.classList.add('reveal') 
    revealObserver.observe(block)
})