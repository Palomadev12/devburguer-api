import 'dotenv/config';
const port = process.env.PORT || 3001;
import app from './app.js';

import './database/index.js';

app.listen(port, () => console.log('Application is running at port 3001'));
