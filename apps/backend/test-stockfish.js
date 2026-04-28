import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const url = require.resolve('stockfish/src/stockfish-nnue-16-single.js');
const StockfishFactory = require(url);
console.log("StockfishFactory is:", typeof StockfishFactory);
const result1 = StockfishFactory();
console.log("Result of StockfishFactory():", typeof result1);
try {
  let p = Promise.resolve();
  if (typeof result1 === 'function') {
      const result2 = result1();
      console.log("Result of StockfishFactory()():", typeof result2, result2 instanceof Promise);
      p = typeof result2.then === 'function' ? result2 : Promise.resolve(result2);
  } else {
      p = typeof result1.then === 'function' ? result1 : Promise.resolve(result1);
  }
  p.then(engine => {
    console.log("Engine type:", typeof engine);
    console.log("engine keys:", Object.keys(engine).slice(0, 10));
    engine.postMessage('uci');
    engine.addMessageListener && engine.addMessageListener(console.log);
    setTimeout(() => process.exit(0), 500);
  });
} catch(e) {
  console.error("Error:", e);
}
