const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profile_img = document.getElementById('profile_img');
const name = document.getElementById('name');
const date = document.getElementById('date');

const animated_bgs = document.querySelectorAll('.animated-bg');
const animated_bg_texts = document.querySelectorAll('.animated-bg-text');

// Simulate a 2.5-second loading delay before showing actual content
setTimeout(getData, 2500);

function getData() {
  header.innerHTML =
    '<img src="https://images.pexels.com/photos/26799102/pexels-photo-26799102/free-photo-of-a-laptop-on-a-table.jpeg" />';
  title.innerHTML = 'Lorem ipsum dolor sit amet';
  excerpt.innerHTML =
    'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore perferendis';
  profile_img.innerHTML =
    '<img src="https://media.istockphoto.com/id/2194078950/photo/profile-picture-of-smiling-confident-arabic-businessman.jpg?s=612x612&w=0&k=20&c=hFoHVfmAgOET8r1unu8uoPvgwLzaFllpz9jeOdBxSgE=" />';
  name.innerHTML = 'John Doe';
  date.innerHTML = 'Oct 08, 2020';

  // Remove the shimmer placeholder classes once data loads
  animated_bgs.forEach((bg) => bg.classList.remove('animated-bg'));
  animated_bg_texts.forEach((bg) => bg.classList.remove('animated-bg-text'));
}