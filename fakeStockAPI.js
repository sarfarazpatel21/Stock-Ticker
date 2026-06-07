export function getStockData(){
    return{
        name: 'QtechAI',
        sym: 'QTA',
        price: (Math.random()*2+1).toFixed(2),//return price
        time: new Date().toLocaleTimeString("en-GB")
    }
}