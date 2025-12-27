const { io } = require("socket.io-client");

const testSocket = () => {
  const ekjon = io("http://localhost:5005");

  ekjon.on("connect", () => {
    console.log("Connect hoise! ✅");
    ekjon.emit("bolBoltu", { boltu: "TestManush", kotha: "Halla Gulla!" });
  });

  ekjon.on("shobaiShun", (data) => {
    console.log("Kotha ashche: ", data);
    if (data.kotha === "Halla Gulla!") {
      console.log("Test pass! 🏆");
      process.exit(0);
    }
  });

  setTimeout(() => {
    console.log("Test fail... ⏳");
    process.exit(1);
  }, 5000);
};

testSocket();
