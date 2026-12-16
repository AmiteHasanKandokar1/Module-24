const getStockStatus =(stock:number):string=>{
    if(stock<1){
        return "Out of Stock";
    }
    else if(stock>=1 && stock <=5){
        return "Almost Sold Out"
    }
    else if(stock>=6 && stock <=20){
        return "Available"
    }
    else{
        return "In Stock"
    }
}

console.log(getStockStatus(0))
console.log(getStockStatus(4))
console.log(getStockStatus(17))
console.log(getStockStatus(50))