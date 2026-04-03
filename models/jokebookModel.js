const { Pool } = require("pg");

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

async function getCategories() {
    const result = await pool.query("SELECT name FROM categories");
    return result.rows;
}

async function getJokesByCategory(category, limit) {
    let query = `
    SELECT setup, delivery FROM jokes
    JOIN categories ON jokes.category_id = categories.id
    WHERE categories.name = $1
    `;
    if (limit) {
        query += ` LIMIT ${limit}`;
    }

    const result = await pool.query(query, [category]);
    return result.rows;

}

async function getRandomJoke() {
    const result = await pool.query(`
        SELECT setup, delivery
        FROM jokes
        ORDER BY RANDOM()
        LIMIT 1
        `);
        return result.rows[0];
}

async function addJoke(category, setup, delivery) {
    const cat = await pool.query(
        "SELECT id FROM categories WHERE name = $1",
        [category]
    );

    if (cat.rows.length == 0){
        throw new Error ("invalid category");
    }
    
    const category_id = cat.rows[0].id;

    await pool.query(
        "INSERT INTO jokes (category_id, setup, delivery) VALUES ($1, $2, $3)",
        [category_id, setup, delivery] 
    );
    return await getJokesByCategory(category);
}

modeule.exports ={
    getCategories,
    getJokesByCategory,
    getRandomJoke,
    addJoke
};