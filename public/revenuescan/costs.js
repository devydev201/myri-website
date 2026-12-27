(() => {
  const form = document.getElementById("costForm");
  const result = document.getElementById("costResult");
  const money = cents => (cents / 100).toLocaleString("en-US",{style:"currency",currency:"USD"});
  const cents = field => Math.round(field.valueAsNumber * 100);
  const difference = n => n === 0 ? "same cost" : money(Math.abs(n)) + (n > 0 ? " less" : " more");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const {collections,cost,setup} = form.elements;
    const rows = [4,6].map(rate => {
      const monthly = Math.round(cents(collections) * rate / 100);
      const change = cents(cost) - monthly;
      let line = rate + "% plan: " + money(monthly) + "/month (" + difference(change) + " than current costs).";
      if (change === 0) line = rate + "% plan: " + money(monthly) + "/month (same as current costs).";
      if (setup.value !== "") {
        const total = 12 * monthly + cents(setup);
        line += "\nFirst year including setup: " + money(total) + " (" + difference(12 * cents(cost) - total) + ").";
      }
      return line;
    });
    if (!setup.value) rows.push("Monthly comparisons exclude setup. Enter your quoted fee to compare first-year totals.");
    result.textContent = rows.join("\n\n");
  });
  for (const type of ["input","reset"]) form.addEventListener(type, () => { result.textContent = ""; });
  document.getElementById("clear").addEventListener("click", () => form.reset());
  document.getElementById("costFields").disabled = false;
})();
