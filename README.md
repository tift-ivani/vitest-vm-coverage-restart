# V8 coverage is restarted for every test file in the vm pools

```
npm install
npm run test:vm          # "Profiler.startPreciseCoverage called again" for every file after the first
npm run test:no-isolate  # never printed
```

`setup.js` logs each `Profiler.startPreciseCoverage` call. The first file's call happens before the setup file runs, so it is not logged.
