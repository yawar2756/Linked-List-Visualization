(() => {
  const form = document.querySelector("#pairControls");
  const input = form.querySelector("input");
  const take = document.querySelector("#takePair");
  let stack, queue;
  function paint(message) {
    for (const [name, values] of [["stack", stack], ["queue", queue]]) {
      document.getElementById(name + "Row").replaceChildren(...values.map((value, i) => {
        const item = document.createElement("li");
        item.textContent = (i ? "" : name === "stack" ? "Top · " : "Front · ") + value;
        return item;
      }));
    }
    take.disabled = !stack.length;
    form.querySelector("button").disabled = stack.length >= 8;
    document.querySelector("#pairResult").textContent = message + " · " + stack.length + " / 8 slots used";
  }
  function reset() {
    stack = [30,20,10];
    queue = [10,20,30];
    input.value = 40;
    paint("Inserted 10, 20, 30");
  }
  form.onsubmit = event => {
    event.preventDefault();
    if (stack.length >= 8) return;
    stack.unshift(input.valueAsNumber);
    queue.push(input.valueAsNumber);
    paint("Added " + input.value);
  };
  take.onclick = () => paint("Popped " + stack.shift() + " · Dequeued " + queue.shift());
  document.querySelector("#resetPair").onclick = reset;
  reset();
})();
