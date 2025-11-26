const express = require('express');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const webhookRoutes = require('./routes/webhook');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(morgan('dev'));
app.use(bodyParser.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/webhook', webhookRoutes);

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
