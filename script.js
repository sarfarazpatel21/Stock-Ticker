import { getStockData } from "./fakeStockAPI.js"
console.log(getStockData())

setInterval(function(){
    const stockData = getStockData()
    renderStockTicker(stockData)
}, 1500)

let prevPrice = null

function renderStockTicker(stockData){
let Name = document.getElementById('name')
let Symbol = document.getElementById('symbol')
let Price = document.getElementById('price')
let priceIcon = document.getElementById('price-icon')
let Time = document.getElementById('time')

const {name, sym, price, time} = stockData

const priceDirectionIcon = price > prevPrice ? 'green.svg' : price < prevPrice ? 'red.svg' : 'grey.svg'
const priceIconElement = document.createElement('img')
priceIconElement.src = `svg/${priceDirectionIcon}`
priceIcon.alt = 'Price Direction'
priceIcon.innerHTML = '' // Clear previous icon
priceIcon.appendChild(priceIconElement)

Name.innerText = name
Symbol.innerText = sym
Price.innerText = price
Time.innerText = time

prevPrice = price
}