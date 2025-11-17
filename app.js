var stats =[
    {
        'city': 'San Juan', 
        'zip': '00926', 
        'state': 'PR', 
        'income': '34781',
        'age': '44'
    },
    {
        'city': 'Corona', 
        'zip': '11368', 
        'state': 'NY', 
        'income': '50797',
        'age': '32'
    },
    {
        'city': 'Chicago', 
        'zip': '60629', 
        'state': 'IL', 
        'income': '42019',
        'age': '31'
    },
    {
        'city': 'El Paso', 
        'zip': '79936', 
        'state': 'TX', 
        'income': '54692',
        'age': '31'
    },
    {
        'city': 'Los Angeles', 
        'zip': '90011', 
        'state': 'CA', 
        'income': '36954',
        'age': '28'
    },
    {
        'city': 'Norwalk', 
        'zip': '90650', 
        'state': 'CA', 
        'income': '66453',
        'age': '35'
    }
]


const { MongoClient } = require('mongodb');
const url = 'mongodb://127.0.0.1:27017'; 

// TASK 1
async function task1() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    const db = client.db('statsdb'); 
    console.log('Task 1: Database "statsdb" is selected/created.');
  } catch (err) {
    console.log('Task 1 ERROR:', err);
  } finally {
    await client.close();
  }
}

// TASK 2
async function task2() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    const db = client.db('statsdb');
    await db.createCollection('uscensus');
    console.log('Task 2: Collection "uscensus" created.');
  } catch (err) {
    console.log('Task 2 ERROR:', err);
  } finally {
    await client.close();
  }
}

// TASK 3
async function task3() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    const db = client.db('statsdb');
    const collection = db.collection('uscensus');
    const result = await collection.insertMany(stats);
    console.log(`Task 3: Inserted ${result.insertedCount} records from stats array.`);
  } catch (err) {
    console.log('Task 3 ERROR:', err);
  } finally {
    await client.close();
  }
}

// TASK 4
async function task4() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    const db = client.db('statsdb');
    const collection = db.collection('uscensus');

    const extra = [
      { city: 'Pacoima',   zip: '91331', state: 'CA', income: '60360', age: '33' },
      { city: 'Ketchikan', zip: '99950', state: 'AK', income: '00000', age: '00' }
    ];

    const result = await collection.insertMany(extra);
    console.log(`Task 4: Inserted ${result.insertedCount} extra records.`);
  } catch (err) {
    console.log('Task 4 ERROR:', err);
  } finally {
    await client.close();
  }
}

// TASK 5
async function task5() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    const db = client.db('statsdb');
    const collection = db.collection('uscensus');

    const doc = await collection.findOne({ city: 'Corona', state: 'NY' });
    if (doc) {
      console.log('Task 5: Zip for Corona, NY is', doc.zip);
    } else {
      console.log('Task 5: Corona, NY not found.');
    }
  } catch (err) {
    console.log('Task 5 ERROR:', err);
  } finally {
    await client.close();
  }
}

// TASK 6
async function task6() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    const db = client.db('statsdb');
    const collection = db.collection('uscensus');

    const cursor = collection.find(
      { state: 'CA' },
      { projection: { _id: 0, city: 1, income: 1 } }
    );
    const results = await cursor.toArray();
    console.log('Task 6: Income for all cities in California:');
    console.log(results);

    // пример с регулярокой (как на слайде myquery = { address: /^S/ })
    const regexQuery = { city: /^S/ };
    const sCities = await collection.find(
      regexQuery,
      { projection: { _id: 0, city: 1, state: 1 } }
    ).toArray();
    console.log("Task 6 (example): Cities starting with 'S':");
    console.log(sCities);
  } catch (err) {
    console.log('Task 6 ERROR:', err);
  } finally {
    await client.close();
  }
}

// TASK 7
async function task7() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    const db = client.db('statsdb');
    const collection = db.collection('uscensus');

    const result = await collection.updateMany(
      { state: 'AK' },
      { $set: { income: '38910', age: '46' } }
    );

    console.log(`Task 7: Updated ${result.modifiedCount} record(s) for Alaska (AK).`);
  } catch (err) {
    console.log('Task 7 ERROR:', err);
  } finally {
    await client.close();
  }
}

// TASK 8
async function task8() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    const db = client.db('statsdb');
    const collection = db.collection('uscensus');

    const cursor = collection.find({}).sort({ state: 1 });
    const results = await cursor.toArray();

    console.log('Task 8: Records sorted by state (ascending):');
    console.log(results);
  } catch (err) {
    console.log('Task 8 ERROR:', err);
  } finally {
    await client.close();
  }
}

// task1();
// task2();
// task3();
// task4();
// task5();
// task6();
// task7();
 task8();