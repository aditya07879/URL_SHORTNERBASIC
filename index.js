import express from 'express'
const app = express();
const PORT = 3000;


app.get('/', (req,res) => {
    res.status(200).json({msg: "server is up & running"})
})

app.listen(3000, ()=> {
    console.log(`server is running on ${PORT}`);
})
