// const request=require("request");
// weather-API

const forcast=require("./data1/forcast")
const geocode=require("./data1/geocode")
const country=process.argv[2]
// geocode-API

geocode(country, (error,data)=>{
    console.log("Error: ", error)
    console.log("Data: ", data)
    forcast(data.latitude ,data.longitude,(error,data)=>{
console.log("Error: ", error)
console.log("Data: ", data)
})
    })
    
