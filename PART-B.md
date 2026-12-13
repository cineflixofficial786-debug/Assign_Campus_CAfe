# Part B: Where Should the Cafe Keep Its Data?

Muhammad Hassan Iqbal (Roll No. 241923) - CSI-513 Assignment 1

Part B is written analysis only. No database is built into the app.
The answers below use the official documentation of each database.

## Q4: Know Your Databases

Two local databases (AsyncStorage and SQLite, on the phone) and two
cloud databases (Supabase and Firebase Firestore, online).

|  | AsyncStorage (local)<br>https://github.com/react-native-async-storage/async-storage | SQLite (local)<br>https://docs.expo.dev/versions/latest/sdk/sqlite/ | Supabase (cloud)<br>https://supabase.com/docs | Firebase Firestore (cloud)<br>https://firebase.google.com/docs/firestore |
| --- | --- | --- | --- | --- |
| Storage structure | Key-value pairs, not tables | Tabular SQL tables on phone | Tabular SQL Postgres tables online | Object-based NoSQL documents and collections |
| Type of data it handles best | Small simple flexible values | Structured related local records | Structured shared relational data | Flexible nested document data |
| Offline support | Fully offline on device | Fully offline on device | Needs internet; no built-in cache | Caches data, syncs later |
| Ideal use case | Settings, favourites, session state | Cart and local records | Shared menu changed daily | Live shared order updates |
| Scalability | One device, small data | One device, moderate data | Cloud Postgres, scales well | Automatic Google cloud scaling |
