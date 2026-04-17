db = db.getSiblingDB('eventlog');

db.createUser({
  user: "tron",
  pwd: "123456",
  roles: [{ role: "dbOwner", db: "eventlog" }]
});