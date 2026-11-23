(() => {
  "use strict";
  const menu = {
    "es kopi susu": { name: "Es Kopi Susu", price: 18000 },
    "americano": { name: "Americano", price: 16000 },
    "matcha latte": { name: "Matcha Latte", price: 28000 }
  };
  const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
  // Satu array terdalam adalah satu struk. Variasi ejaan sengaja disertakan.
  const weeks = [
    { label: "2–8 Nov 2026", days: [
      [[["Es Kopi Susu", 2]], [["Americano", 1], ["Matcha Latte", 1]]],
      [[["americano", 2]], [["es kopi susu", 2]]],
      [[["Es Kopi Susu", 3], ["Matcha Latte", 1]]],
      [[["Matcha Latte", 2]], [["Americano", 2]]],
      [[["es kopi susu", 3]], [["Matcha Latte", 2]]],
      [[["Es Kopi Susu", 3], ["Americano", 2]], [["Matcha Latte", 3]], [["es kopi susu", 2]]],
      [[["matcha latte", 3]], [["Es Kopi Susu", 2], ["Americano", 1]]]
    ] },
    { label: "9–15 Nov 2026", days: [
      [[["Es Kopi Susu", 2], ["Matcha Latte", 2]], [["Americano", 2]]],
      [[["Matcha Latte", 2]], [["es kopi susu", 2]]],
      [[["Americano", 2]], [["Es Kopi Susu", 3], ["Matcha Latte", 1]]],
      [[["matcha latte", 3]], [["Es Kopi Susu", 2]]],
      [[["Americano", 2], ["Matcha Latte", 2]], [["es kopi susu", 3]]],
      [[["Es Kopi Susu", 3], ["Matcha Latte", 2]], [["Americano", 3]], [["matcha latte", 3]]],
      [[["Es Kopi Susu", 4]], [["Matcha Latte", 3]], [["Americano", 1], ["es kopi susu", 2]]]
    ] }
  ];
  const rupiah = new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  });
  const percent = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 });

  function aggregate(week) {
    const products = new Map();
    let transactions = 0;
    const daily = week.days.map(receipts => {
      let dayRevenue = 0;
      transactions += receipts.length;
      for (const receipt of receipts) {
        for (const [rawName, quantity] of receipt) {
          const key = rawName.trim().toLowerCase();
          const item = menu[key];
          const product = products.get(key) || { name: item.name, units: 0, revenue: 0 };
          const amount = item.price * quantity;
          product.units += quantity;
          product.revenue += amount;
          products.set(key, product);
          dayRevenue += amount;
        }
      }
      return dayRevenue;
    });
    const revenue = daily.reduce((sum, value) => sum + value, 0);
    return { daily, revenue, transactions, average: revenue / transactions, products: [...products.values()] };
  }

  const summaries = weeks.map(aggregate);
  const maximum = Math.max(...summaries.flatMap(week => week.daily));

  function mount(host) {
    host.className = "demo-panel";
    host.innerHTML = `
      <div class="demo-head"><h3>Coba dashboard</h3><span class="demo-note">Data simulasi · November 2026</span></div>
      <div class="demo-controls">
        <label>Periode<select class="week-select"></select></label>
        <label>Urutkan menu<select class="sort-select"><option value="units">Jumlah gelas</option><option value="revenue">Omzet</option></select></label>
      </div>
      <div class="demo-metrics">
        <div><span>Omzet</span><strong data-metric="revenue"></strong></div>
        <div><span>Transaksi</span><strong data-metric="transactions"></strong></div>
        <div><span>Rata-rata belanja</span><strong data-metric="average"></strong></div>
      </div>
      <div class="chart-title"><b>Omzet harian</b><span class="day-value" aria-live="polite"></span></div>
      <div class="bars" role="group" aria-label="Omzet per hari"></div>
      <table class="demo-table"><caption>Peringkat menu</caption><thead><tr><th scope="col">Menu</th><th scope="col">Gelas</th><th scope="col">Omzet</th></tr></thead><tbody></tbody></table>
      <p class="demo-comparison"></p>`;
    const period = host.querySelector(".week-select");
    const sort = host.querySelector(".sort-select");
    const bars = host.querySelector(".bars");
    const dayValue = host.querySelector(".day-value");
    const body = host.querySelector("tbody");
    let selectedDay = 5;
    weeks.forEach((week, index) => period.add(new Option(week.label, String(index))));
    period.value = "1";

    function showDay(index) {
      selectedDay = index;
      const amount = summaries[Number(period.value)].daily[index];
      dayValue.textContent = days[index] + " · " + rupiah.format(amount);
      Array.from(bars.children).forEach((bar, i) => bar.setAttribute("aria-pressed", String(i === index)));
    }
    function render() {
      const week = summaries[Number(period.value)];
      host.querySelector('[data-metric="revenue"]').textContent = rupiah.format(week.revenue);
      host.querySelector('[data-metric="transactions"]').textContent = String(week.transactions);
      host.querySelector('[data-metric="average"]').textContent = rupiah.format(week.average);
      const ranking = [...week.products].sort((a,b) => b[sort.value] - a[sort.value] || a.name.localeCompare(b.name, "id"));
      body.replaceChildren();
      ranking.forEach(product => {
        const row = body.insertRow();
        [product.name, String(product.units), rupiah.format(product.revenue)].forEach(text => {
          row.insertCell().textContent = text;
        });
      });
      bars.replaceChildren();
      week.daily.forEach((amount, index) => {
        const bar = document.createElement("button");
        bar.type = "button";
        bar.className = "bar";
        bar.setAttribute("aria-label", days[index] + ", " + rupiah.format(amount));
        const column = document.createElement("i");
        column.setAttribute("aria-hidden", "true");
        column.style.height = (100 * amount / maximum) + "%";
        const label = document.createElement("span");
        label.textContent = days[index].slice(0,3);
        bar.append(column, label);
        bar.addEventListener("click", () => showDay(index));
        bars.append(bar);
      });
      showDay(selectedDay);
    }
    const change = (summaries[1].revenue / summaries[0].revenue - 1) * 100;
    host.querySelector(".demo-comparison").textContent = "Omzet berubah dari " + rupiah.format(summaries[0].revenue) + " pada minggu pertama menjadi " + rupiah.format(summaries[1].revenue) + " pada minggu kedua (" + (change >= 0 ? "+" : "") + percent.format(change) + "%).";
    period.addEventListener("change", render);
    sort.addEventListener("change", render);
    render();
  }
  window.CoffeeDashboard = { mount };
})();
