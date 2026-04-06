const express = require("express")
const fetch = require("node-fetch")

const app = express()
const PORT = process.env.PORT || 3000

const ICECAST_URL = "http://uk15freenew.listen2myradio.com:4243/"

/* CORS abierto */
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*")
  next()
})

app.get("/metadata", async (req, res) => {

  try{
    const response = await fetch(ICECAST_URL)
    const html = await response.text()

    /* ===== PARSE REAL (tu caso) ===== */

    const songMatch = html.match(
      /<td>\s*Current Song:\s*<\/td>\s*<td[^>]*>(.*?)<\/td>/i
    )

    const listenersMatch = html.match(
      /<td>\s*Current Listeners:\s*<\/td>\s*<td[^>]*>(\d+)/i
    )

    const data = {
      song: songMatch ? songMatch[1].trim() : null,
      listeners: listenersMatch ? parseInt(listenersMatch[1]) : null,
      online: html.includes("Icecast")
    }

    res.json(data)

  } catch(err){
    res.json({
      error: true,
      message: err.message
    })
  }
})

app.get("/", (req, res) => {
  res.send("Radio proxy funcionando ✔")
})

app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto " + PORT)
})