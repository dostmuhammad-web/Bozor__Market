export const formatPrice=(price)=> price==null?'': new Intl.NumberFormat('uz-UZ').format(price)+" so'm";
export const discountPercent=(price,oldPrice)=> !oldPrice||oldPrice<=price?0:Math.round(((oldPrice-price)/oldPrice)*100);
