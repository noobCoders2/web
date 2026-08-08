import mysql from 'mysql2';

const db =  mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'mypersonalweb'
})


db.connect((err) => {
  if(err){
    console.error('Database connection failed: ', err.message);
    return;
  }

  console.log("Connected Successfully")
})

export default db;