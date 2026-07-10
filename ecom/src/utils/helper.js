export function formatPrice(price){
return `₹${price.toLocaleString("en-IN")}`;
}

export function applyDiscount(price, percent){
return price - (price * percent/100);
}