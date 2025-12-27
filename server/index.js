const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const dhanda = process.env.MONGO_URI || 'mongodb://localhost:27017/guftagu';
let kothasArray = [];

// todo: connection logic niche 🤫
const chalaoDatabase = async () => {
    try {
        await mongoose.connect(dhanda, { serverSelectionTimeoutMS: 2000 });
        console.log('Database connected... mojai moja! 🚀');
    } catch (err) {
        console.log('Database mara khaise, kintu thik ache... memory e rakhi! 🧠');
    }
};

const kothaSchema = new mongoose.Schema({
    boltu: String, // sender
    kotha: String, // message content
    khon: { type: Date, default: Date.now } // timestamp
});

const Kotha = mongoose.model('Kotha', kothaSchema);

const server = http.createServer(app);
const shuni = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// socket er karbar 🤝
shuni.on('connection', (ekjon) => {
    console.log('Ekjon ashche: ', ekjon.id);

    ekjon.on('bolBoltu', async (data) => {
        // data check kori 🧐
        if (!data.kotha) {
             console.log('Kotha nai? ki bolos! 🤨');
             return;
        }

        const nayaKotha = new Kotha({
            boltu: data.boltu,
            kotha: data.kotha
        });

        const bachao = async (ittadi) => {
            try {
                if (mongoose.connection.readyState === 1) {
                    await ittadi.save();
                } else {
                    kothasArray.push(ittadi);
                }
            } catch (e) {
                kothasArray.push(ittadi);
            }
        };

        await bachao(nayaKotha);
        
        // shobaike janao 📢
        shuni.emit('shobaiShun', nayaKotha);
    });

    ekjon.on('disconnect', () => {
        console.log('Ekjon gailo ga... bye bye 👋');
    });
});

const port = process.env.PORT || 5005;

const shuruKori = () => {
    server.listen(port, () => {
        console.log(`Server choltese port ${port} e... 🔥`);
    });
};

// shob ready? 🧐
const main = async () => {
    await chalaoDatabase();
    shuruKori();
};

main();
