const { Worker } = require("worker_threads");
const fs = require('fs');
const feeds = require('../feeds.js');

// dot env
require('dotenv').config();

//removing old zips
fs.existsSync('./zips') && fs.rmSync('./zips', { recursive: true });
fs.mkdirSync('./zips');

//removing old csvs
fs.existsSync('./csv') && fs.rmSync('./csv', { recursive: true });
fs.mkdirSync('./csv');

//removing old data
fs.existsSync('./data') && fs.rmSync('./data', { recursive: true });
fs.mkdirSync('./data');

const startValue = new Date().valueOf();

Object.keys(feeds).forEach((feed) => {
  if (feeds[feed].disabled === true) return;
  //if (feed != 'cta') return;
  //if (feed != 'ontario_northland') return;
  //if (!feeds[feed].url.includes('passio')) return;

  const worker = new Worker(
    __dirname + "/generateWorker.js",
    {
      workerData: {
        feed,
        feeds,
      }
    }
  );

  worker.on("message", (message) => {
    if (message === 'finished') {
      console.log('worker end:', new Date().valueOf() - startValue, 'ms');
    }
  });
});

console.log('end:', new Date().valueOf());