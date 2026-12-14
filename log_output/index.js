const { randomUUID } = require("crypto");
const express = require("express");
const fs = require("fs");

const DEFAULT_PORT = 3000;

const randomStringOnStartUp = randomUUID();

const app = express();
const port = process.env.PORT || DEFAULT_PORT;
const PING_PONG_HOST = process.env.PING_PONG_HOST;

if (!PING_PONG_HOST) {
  console.error("Ping Pong host is not set.");
  throw Error("Ping Pong host is not set.");
}

const server = app.listen(port, () => {
  console.info(`Server started in port ${server.address().port}`);
});

app.get("/", async (request, response) => {
  try {
    const pingPongCounterResponse = await fetch(`http://${PING_PONG_HOST}/pings`);
    if (!pingPongCounterResponse.ok) {
      return response.status(pingPongCounterResponse.status).send("Could not retrieve ping pong count");
    }
    const pingPongCounter = await pingPongCounterResponse.text();
    response
      .type("text/plain")
      .send(`${new Date().toISOString()}: ${randomStringOnStartUp}\nPing / Pongs: ${pingPongCounter}`);
  } catch (error) {
    console.error(`An error occurred: ${error}`);
    response.send("An error occurred while retrieving log file.");
  }
});























