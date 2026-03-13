import express from 'express';
const app = express();
const port = Number(process.env.PORT) || 3000;
app.use(express.json());
app.get('/', (request, response) => {
    response.send('Express + TypeScript Server');
});
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map