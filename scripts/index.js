const allWorksEl = document.getElementById('all-works');
const tatooEl = document.getElementById('tatoo');
const dreadlockEl = document.getElementById('dreadlock');
const filterTabs = document.querySelectorAll('.portfolio .nav-link');

// Ensure ONLY #all-works is visible on initial page load
allWorksEl.classList.remove('d-none');
tatooEl.classList.add('d-none');
dreadlockEl.classList.add('d-none');


let img1 = '../public/media/images/dreadloks1.webp';
let img2 = '../public/media/images/dreadloks2.webp';
let img3 = '../public/media/images/dreadloks3.webp';
let img4 = '../public/media/images/dreadloks4.webp';
let img5 = '../public/media/images/dreadloks5.webp';
let img6 = '../public/media/images/dreadlocks6.webp';

let img8 = '../public/media/images/tatoo1.webp';
let img9 = '../public/media/images/tattoo2.webp';
let img10 = '../public/media/images/tatoo3.webp';
let img11 = '../public/media/images/tatoo4.webp';
let img12 = '../public/media/images/tatoo5.webp';


const imagesList = [img1, img2, img5, img6, img9, img11];
const tatooImages = [img8, img9, img10, img11, img12];
const dreadlockImages = [img1, img2, img3, img4, img5, img6];

// 1. Function to build and inject gallery cards into any container
function renderGallery(images, container) {
  let galleryHTML = '';

  for (let i = 0; i < images.length; i++) {
    galleryHTML += `
      <figure class="col mb-0">
        <img src="${images[i]}" class="img-fluid rounded border border-secondary object-fit-cover w-100" style="height: 220px;" alt="Studio work ${i + 1}">
      </figure>
    `;
  }

  container.innerHTML = galleryHTML;
}

// 2. Populate all three sections
renderGallery(imagesList, allWorksEl);
renderGallery(tatooImages, tatooEl);
renderGallery(dreadlockImages, dreadlockEl);

// 3. Toggle active tab and show/hide matching gallery container
const galleries = [allWorksEl, tatooEl, dreadlockEl];

for (let i = 0; i < filterTabs.length; i++) {
  filterTabs[i].addEventListener('click', function (e) {
    e.preventDefault();

    // Move .active to the clicked tab
    for (let j = 0; j < filterTabs.length; j++) {
      filterTabs[j].classList.remove('active');
      filterTabs[j].removeAttribute('aria-current');
    }
    this.classList.add('active');
    this.setAttribute('aria-current', 'page');

    // Hide all galleries, then show only the one matching href (#all-works, #tatoo, or #dreadlock)
    const targetId = this.getAttribute('href').replace('#', '');
    for (let k = 0; k < galleries.length; k++) {
      if (galleries[k].id === targetId) {
        galleries[k].classList.remove('d-none');
      } else {
        galleries[k].classList.add('d-none');
      }
    }
  });
}
