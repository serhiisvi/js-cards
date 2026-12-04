function slidesPlagin(activeSlide = 3) {
  const slides = document.querySelectorAll('.slide')

  slides[activeSlide].classList.add('active')

  for (const slide of slides) {
    slide.addEventListener('click', () => {
      clearActiveclases()

      slide.classList.add('active')
    })
  }

  function clearActiveclases() {
    slides.forEach((slide) => {
      slide.classList.remove('active')
    })
  }
}

slidesPlagin()