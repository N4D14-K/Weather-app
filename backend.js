import express from "express"
import morgan from "morgan"

let app = express()
app.use(morgan("dev"))
//allow app to read form data 
app.use(express.urlencoded({ extended: true }))

async function homepage(request, response) {
    if (request.method === "POST") {
        console.log("POST request received")
        console.log(request.body.city)
        //TOD0: find weather of city
        let link = "https://api.weatherapi.com/v1/current.json?key=bd26d67b26574a89812133340252502&q="
        let fullLink = link + request.body.city
        let resp = await fetch(fullLink)
        let weatherjson = await resp.json()
        return response.send(`<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Weather - ${weatherjson["location"]["name"]}</title>
</head>

<body>
    <div id="weather">
        <h1 class="city">${weatherjson["location"]["name"]}</h1>
        <section>
            <h1 class="temp">23 <sup>oc</sup></h1>
            <p class="condition">${weatherjson["current"]["condition"]["text"]}</p>
        </section>
    </div>

    <!-- cards -->
    <div id="AllCards">
        <div id="card">
            <p>Humidity</p>
            <h2>${weatherjson["current"]["humidity"]}</h2>
        </div>

        <div id="card">
            <p>Wind</p>
            <h2>${weatherjson["current"]["wind_kph"]} km/h</h2>
        </div>

        <div id="card">
            <p>Cloud Cover</p>
            <h2>${weatherjson["current"]["cloud"]}%</h2>
        </div>
    </div>

    <a class="back" href="/homepage">&larr; Search another city</a>
</body>

<style>
    * {
        box-sizing: border-box;
    }

    body {
        margin: 0;
        min-height: 100vh;
        background-color: #000;
        color: #fff;
        font-family: "Segoe UI", Arial, sans-serif;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 40px;
        padding: 20px;
    }

    #weather {
        display: flex;
        gap: 100px;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        background-color: gold;
        color: #000;
        padding: 40px 70px;
        border-radius: 30px;
        box-shadow: 0 0 40px rgba(255, 215, 0, 0.25);
    }

    #weather h1 {
        margin: 0;
    }

    .city {
        font-size: 2.5rem;
        letter-spacing: 1px;
    }

    .temp {
        font-size: 3rem;
    }

    .condition {
        margin: 5px 0 0;
        font-size: 1.1rem;
        font-weight: 600;
    }

    #AllCards {
        display: flex;
        gap: 24px;
        flex-wrap: wrap;
        justify-content: center;
    }

    #card {
        width: 160px;
        height: 130px;
        background-color: #111;
        border: 2px solid gold;
        border-radius: 20px;
        padding: 20px;
        text-align: center;
        transition: transform 0.2s, background-color 0.2s;
    }

    #card:hover {
        transform: translateY(-5px);
        background-color: #1c1c1c;
    }

    #card p {
        margin: 0 0 10px;
        color: #fff;
        text-transform: uppercase;
        font-size: 0.8rem;
        letter-spacing: 2px;
    }

    #card h2 {
        margin: 0;
        color: gold;
        font-size: 1.6rem;
    }

    .back {
        color: gold;
        text-decoration: none;
        border-bottom: 1px solid gold;
        padding-bottom: 2px;
    }

    .back:hover {
        color: #fff;
        border-color: #fff;
    }
</style>
</html>`)
        console.log(await resp.json())
    }
    else if (request.method === "GET") {
        console.log("GET request received")
    }

    return response.send(`<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Weather App</title>
</head>

<body>
    <div id="search">
        <h1>WEATHER APP</h1>
        <form method="post">
            <input name="city" placeholder="Enter city name" type="text" required>
            <br>
            <button>check weather</button>
        </form>
    </div>
</body>

<style>
    * {
        box-sizing: border-box;
    }

    body {
        margin: 0;
        min-height: 100vh;
        background-color: #000;
        font-family: "Segoe UI", Arial, sans-serif;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    #search {
        background-color: gold;
        color: #000;
        width: 400px;
        height: 400px;
        border-radius: 40px;
        box-shadow: 0 0 50px rgba(255, 215, 0, 0.3);
        display: flex;
        /*i wanna move items*/
        flex-direction: column;
        /*stack them on top */
        align-items: center;
        /*center from left to right */
        justify-content: center;
        /*center from top to bottom */
    }

    #search h1 {
        margin: 0 0 30px;
        letter-spacing: 3px;
    }

    form {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    input {
        width: 200px;
        height: 50px;
        border-radius: 20px;
        border: 2px solid #000;
        background-color: #fff;
        color: #000;
        padding: 0 15px;
        font-size: 16px;
        outline: none;
    }

    input:focus {
        box-shadow: 0 0 0 3px #000;
    }

    button {
        width: 200px;
        height: 40px;
        margin-top: 20px;
        background-color: #000;
        color: gold;
        font-size: 16px;
        font-weight: 600;
        border: 2px solid #000;
        border-radius: 10px;
        cursor: pointer;
        transition: background-color 0.2s, color 0.2s;
    }

    button:hover {
        background-color: #fff;
        color: #000;
    }
</style>
</html>`)

}

//attach links
app.get("/homepage", homepage)
app.post("/homepage", homepage)

//run our app
let port = process.env.PORT || 3000
app.listen(port, '0.0.0.0')