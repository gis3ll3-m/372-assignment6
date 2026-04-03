const model = require("../models/jokebookModel");

async function getCategories(req, res) {
    const data = await model.getCategories();
    res.json(data);
}

async function getJokesByCategory(req, res) {
    const { category } = req.params;
    const { limit } = req.query;

    const jokes = await model.getJokesByCategory(category, limit);

    if (jokes.length == 0) {
        return res.status(404).json({ error: "Category not found" });
    }

    res.json(jokes);
}

async function getRandomJoke(req, res) {
    const joke = await model.getRandomJoke();
    res.json(joke);
}

async function addJoke(req, res){
    try{
    const {category, setup, delivery} = req.body;

    if (!category || !setup || !delivery){
        return res.status(400).json({error: "Missing Info"});
    }

    const result = await model.addJoke(category, setup, delivery);

    res.json(result);

    } catch(err){
        console.log("Add joke error: ", err);
        res.status(500).json({ error: "Server crashed"
        });
    }
}

module.exports = {
    getCategories,
    getJokesByCategory,
    getRandomJoke,
    addJoke,
}; 