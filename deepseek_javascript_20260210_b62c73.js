// firebase/functions/index.js
const functions = require('firebase-functions');
const admin = require('firebase-admin');
const TelegramBot = require('node-telegram-bot-api');

admin.initializeApp();

const telegramToken = '8449051992:AAHnkelxy05OVzmfK7wARuZ2rJp7mQ0u9n0';
const bot = new TelegramBot(telegramToken, {polling: false});

exports.sendSignal = functions.https.onRequest(async (req, res) => {
    const signal = req.body;
    
    // Send to Telegram
    await bot.sendMessage(
        '5686391594',
        `📊 Signal: ${signal.symbol} ${signal.action}\nPrice: ${signal.price}`,
        {parse_mode: 'HTML'}
    );
    
    // Save to Firestore
    await admin.firestore().collection('signals').add({
        ...signal,
        timestamp: admin.firestore.FieldValue.serverTimestamp()
    });
    
    res.json({success: true});
});

exports.getSignals = functions.https.onRequest(async (req, res) => {
    const snapshot = await admin.firestore()
        .collection('signals')
        .orderBy('timestamp', 'desc')
        .limit(50)
        .get();
    
    const signals = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));
    
    res.json(signals);
});