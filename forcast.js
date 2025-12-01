const request=require("request");
    const forcast=(latitude,longitude,callback)=>{
        const url="https://api.weatherapi.com/v1/current.json?key=52fc1c0d01d1413ab0a103134253011&q=" + latitude +"," + longitude;
request({url,json:true},(error,response) =>{
    if(error){
        callback("error has occured",undefined)
    }
    else if(response.body.error){
        callback(response.body.error.message,undefined)
    }
    else{
callback(undefined,response.body.location.name+" it is "+response.body.current.condition.text+" and the temperature is "+response.body.current.temp_c)
    
    }
    
})
    }

module.exports=forcast;