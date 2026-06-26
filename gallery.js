const galleryData = {
  'youth-green-entrepreneurship': {
    name: 'Youth Green Entrepreneurship',
    images: ['images/youth-green-entrepreneurship/1.svg']
  },
  'social-protection': {
    name: 'Social Protection Programs',
    images: [
      'images/social-protection/1.jpg',
      'images/social-protection/2.jpg',
      'images/social-protection/3.jpg',
      'images/social-protection/4.jpg'
    ]
  },
  'leadership-climate-action': {
    name: 'Leadership & Climate Action',
    images: [
      'images/leadership-climate-action/1.jpg',
      'images/leadership-climate-action/2.jpg',
      'images/leadership-climate-action/3.jpg',
      'images/leadership-climate-action/4.jpg',
      'images/leadership-climate-action/5.jpg',
      'images/leadership-climate-action/6.jpg'
    ]
  },
  'digital-census': {
    name: 'Digital Census & IT Support',
    images: ['images/digital-census/1.svg']
  },
  'pksf-enrich': {
    name: 'PKSF ENRICH Program',
    images: ['images/pksf-enrich/1.svg']
  },
  'norec': {
    name: 'Norec International Exchange',
    images: ['images/norec/1.svg']
  },
  'sr-dream-it': {
    name: 'SR Dream IT',
    images: ['images/sr-dream-it/1.svg']
  },
  'teaching': {
    name: 'Teaching & Mentoring',
    images: ['images/teaching/1.svg']
  },
  'lead-bangladesh': {
    name: 'LEAD Bangladesh',
    images: [
      'images/lead-bangladesh/1.jpg',
      'images/lead-bangladesh/2.png',
      'images/lead-bangladesh/3.jpg',
      'images/lead-bangladesh/4.jpg',
      'images/lead-bangladesh/5.jpg',
      'images/lead-bangladesh/6.jpg',
      'images/lead-bangladesh/7.jpg',
      'images/lead-bangladesh/8.jpg',
      'images/lead-bangladesh/9.jpg',
      'images/lead-bangladesh/10.jpg',
      'images/lead-bangladesh/11.jpg',
      'images/lead-bangladesh/12.jpg',
      'images/lead-bangladesh/13.jpg',
      'images/lead-bangladesh/14.jpg'
    ]
  }
};

let currentGallery = [];
let currentIndex = 0;

function openGallery(projectKey) {
  const project = galleryData[projectKey];
  if (!project) return;
  currentGallery = project.images;
  currentIndex = 0;
  if (currentGallery.length === 0) {
    document.getElementById('gallery-image').style.display = 'none';
    document.getElementById('gallery-empty').style.display = 'block';
    document.getElementById('gallery-counter').textContent = '0 / 0';
    document.getElementById('gallery-prev').style.display = 'none';
    document.getElementById('gallery-next').style.display = 'none';
  } else {
    document.getElementById('gallery-image').style.display = 'block';
    document.getElementById('gallery-empty').style.display = 'none';
    document.getElementById('gallery-prev').style.display = 'block';
    document.getElementById('gallery-next').style.display = 'block';
    showImage(currentIndex);
  }
  document.getElementById('gallery-modal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function showImage(index) {
  const img = document.getElementById('gallery-image');
  img.src = currentGallery[index];
  document.getElementById('gallery-counter').textContent = `${index + 1} / ${currentGallery.length}`;
  document.getElementById('gallery-prev').style.opacity = index === 0 ? '0.3' : '1';
  document.getElementById('gallery-next').style.opacity = index === currentGallery.length - 1 ? '0.3' : '1';
}

function closeGallery() {
  document.getElementById('gallery-modal').classList.remove('active');
  document.body.style.overflow = '';
}

function prevImage() {
  if (currentIndex > 0) {
    currentIndex--;
    showImage(currentIndex);
  }
}

function nextImage() {
  if (currentIndex < currentGallery.length - 1) {
    currentIndex++;
    showImage(currentIndex);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-gallery]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openGallery(this.dataset.gallery);
    });
  });

  document.getElementById('gallery-close').addEventListener('click', closeGallery);
  document.getElementById('gallery-prev').addEventListener('click', prevImage);
  document.getElementById('gallery-next').addEventListener('click', nextImage);

  document.getElementById('gallery-modal').addEventListener('click', function (e) {
    if (e.target === this) closeGallery();
  });

  document.addEventListener('keydown', function (e) {
    if (!document.getElementById('gallery-modal').classList.contains('active')) return;
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });
});
