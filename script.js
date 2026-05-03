let h2 = document.querySelector(".sub-h2");
let subH2 = document.querySelector(".sub__box_p-one");
let price = document.querySelector(".sub__box_p-two");
let p = document.querySelector(".sub__box_p-three");
let rate = document.querySelector(".ratednum");
let review = document.querySelector(".review");
let decrement = document.querySelector(".btn-decrement");
let increment = document.querySelector(".btn-increment");
let num = document.querySelector(".btn__num-box");
let img = document.querySelector(".sub__box_imgOne");
let hideIncrement = document.querySelector(".hide")

  async function getProducts(){
  let url = "https://dummyjson.com/products/1";
  const rawData = await fetch(url);
  const data = await rawData.json();
  console.log(data);
  
  h2.textContent = data.brand;
  subH2.textContent = data.category;
  price.textContent  = "$" + data.price;
  img.setAttribute("src", data.images);
  p.textContent = data.description;
  rate.textContent = data.rating;
  review.textContent = data.reviews[1].comment;
};
getProducts();

let count = 0;
increment.addEventListener("click", ()=>{
  if(count !== 6){
    num.textContent = count++;
  }
})
decrement.addEventListener("click", ()=>{
  if(count !== -1){
    num.textContent = count--;
  }
})