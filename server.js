const express = require("express")
const http = require("http")
const { Server } = require("socket.io")
const pino = require("pino")

const {
 default: makeWASocket,
 DisconnectReason,
 useMultiFileAuthState,
 fetchLatestBaileysVersion
} = require("@whiskeysockets/baileys")

const app = express()
const server = http.createServer(app)
const io = new Server(server)

app.use(express.json())
app.use(express.static("./"))

let sock

async function connectWA() {

 const { state, saveCreds } =
 await useMultiFileAuthState("./session")

 const { version } =
 await fetchLatestBaileysVersion()

 sock = makeWASocket({
  version,
  logger: pino({ level: "silent" }),
  auth: state,
  browser: ["NOVA", "Chrome", "1.0.0"]
 })

 sock.ev.on("creds.update", saveCreds)

 if (!sock.authState.creds.registered) {

const code =
await sock.requestPairingCode(
"628xxxxxxxxxx"
)

console.log(code)

}

  const {
   connection,
   lastDisconnect
  } = update

  if (connection === "open") {
   console.log("WhatsApp Connected")
   io.emit("status", "CONNECTED")
  }

  if (connection === "close") {

   const shouldReconnect =
   lastDisconnect?.error?.output?.statusCode !==
   DisconnectReason.loggedOut

   console.log("Connection Closed")

   if (shouldReconnect) {
    connectWA()
   }
  }
 })

}

connectWA()

app.post("/send", async (req, res) => {

 try {

  const { number, message } = req.body

  if (!number || !message) {
   return res.json({
    status: false
   })
  }

  await sock.sendMessage(
   number + "@s.whatsapp.net",
   {
    text: message
   }
  )

  res.json({
   status: true,
   message: "Success"
  })

 } catch (e) {

  res.json({
   status: false,
   error: e.message
  })

 }

})

server.listen(3000, () => {
 console.log("Server Running")
})